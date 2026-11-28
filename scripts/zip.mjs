// Scriitor ZIP determinist (fără dependențe, fără programul extern `zip`): aceleași fișiere ⇒ aceiași octeți.
// Intrări sortate după cale (octeți UTF-8), marcă de timp fixă (1980-01-01 00:00:00, minimul formatului DOS), drepturi fixe
// (0644), fără câmpuri extra (nu se scriu uid/gid/ore locale), fără intrări pentru directoare, DEFLATE nivel 9.
import { readdirSync, readFileSync, writeFileSync, lstatSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';
import { deflateRawSync, crc32 } from 'node:zlib';

const DOS_TIME = 0;
const DOS_DATE = (0 << 9) | (1 << 5) | 1; // 1980-01-01

/** Toate fișierele (nu directoarele) de sub `dir`, cu căi relative POSIX, sortate; refuză legături simbolice. */
export function listFiles(dir) {
  const out = [];
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = resolve(d, name);
      const st = lstatSync(p);
      if (st.isSymbolicLink()) throw new Error(`legătură simbolică în pachet: ${p}`);
      if (st.isDirectory()) walk(p);
      else if (st.isFile()) out.push(relative(dir, p).split(sep).join('/'));
      else throw new Error(`fișier special în pachet: ${p}`);
    }
  };
  walk(dir);
  return out.sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)));
}

/** @returns {Buffer} arhiva ZIP */
export function zipDirectory(dir) {
  const files = listFiles(dir);
  if (files.length > 0xfffe) throw new Error('prea multe fișiere pentru ZIP clasic');
  const parts = [];
  const central = [];
  let offset = 0;
  for (const rel of files) {
    if (rel.includes('..') || rel.startsWith('/') || rel.includes('\\') || rel.includes('\0')) throw new Error(`cale nesigură în ZIP: ${rel}`);
    const data = readFileSync(resolve(dir, rel));
    const name = Buffer.from(rel, 'utf8');
    let method = 8;
    let body = deflateRawSync(data, { level: 9 });
    if (body.length >= data.length) {
      method = 0;
      body = data;
    }
    if (data.length >= 0xffffffff || offset >= 0xffffffff) throw new Error('fișier prea mare pentru ZIP clasic');
    const crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4); // versiune necesară
    lh.writeUInt16LE(0x0800, 6); // nume UTF-8
    lh.writeUInt16LE(method, 8);
    lh.writeUInt16LE(DOS_TIME, 10);
    lh.writeUInt16LE(DOS_DATE, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(body.length, 18);
    lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(name.length, 26);
    lh.writeUInt16LE(0, 28);
    parts.push(lh, name, body);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE((3 << 8) | 20, 4); // creat pe UNIX, versiunea 2.0
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(method, 10);
    ch.writeUInt16LE(DOS_TIME, 12);
    ch.writeUInt16LE(DOS_DATE, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(body.length, 20);
    ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(name.length, 28);
    ch.writeUInt32LE(((0o100644 << 16) >>> 0), 38); // fișier obișnuit, 0644
    ch.writeUInt32LE(offset, 42);
    central.push(ch, name);
    offset += lh.length + name.length + body.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}

export function writeZip(dir, file) {
  const buf = zipDirectory(dir);
  writeFileSync(file, buf);
  return buf.length;
}
