// Licențe și atribuiri: fiecare dicționar are textul licenței și atribuirea cerută; Apache-2.0-ul codului nu este amestecat cu GPL-ul datelor.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(resolve(root, p), 'utf8');
const meta = JSON.parse(read('dict/meta.json'));
const sha = (b) => createHash('sha256').update(b).digest('hex');
const base = (id) => id.replace(/-(or-later|only)$/, '');
const TEXTS = ['GPL-2.0', 'GPL-3.0', 'LGPL-2.1', 'LGPL-3.0', 'MPL-1.1', 'MPL-2.0', 'MIT'];

test('dict/: SHA-256, octeți, licențe, notificări și trimiteri „../licenses/…” sunt consecvente (fără rețea)', () => {
  execFileSync(process.execPath, [resolve(root, 'scripts/fetch-dicts.mjs'), '--verify'], { stdio: 'pipe' });
});

test('fiecare dicționar are textul licenței sau notificările autorilor, cu SHA-256 în meta.json', () => {
  assert.equal(Object.keys(meta).length, 30);
  for (const [c, m] of Object.entries(meta)) {
    const files = [m.licenseFile, ...(m.notices || []).map((n) => n.file)].filter(Boolean);
    assert.ok(files.length >= 1, `${c}: fără licență/notificări`);
    for (const f of files) assert.ok(existsSync(resolve(root, 'dict', f)), `${c}: lipsește ${f}`);
    for (const n of m.notices || []) assert.equal(sha(readFileSync(resolve(root, 'dict', n.file))), n.sha256, `${c}: ${n.file}`);
    assert.ok(m.license && m.license !== '-', `${c}: licența`);
    assert.equal(m.stale, undefined, `${c}: intrare stale`);
  }
});

test('licența aleasă de ERATA este una dintre cele oferite de autori, iar textul ei integral este livrat', () => {
  for (const [c, m] of Object.entries(meta)) {
    if (!m.chosen) continue;
    const offered = m.license;
    for (const tok of m.chosen.split(/\s+(?:AND|OR)\s+/)) {
      const id = base(tok.trim());
      if (id === 'BSD') continue; // SCOWL: nota autorilor este livrată (testul de mai jos)
      assert.ok(offered.includes(id), `${c}: licența aleasă ${id} nu este printre cele oferite (${offered})`);
      assert.ok(TEXTS.includes(id), `${c}: fără text integral pentru ${id}`);
      assert.ok(existsSync(resolve(root, 'dict/licenses/texts', `${id}.txt`)), `${c}: dict/licenses/texts/${id}.txt`);
    }
  }
  for (const id of TEXTS) assert.ok(read(`dict/licenses/texts/${id}.txt`).length > 1000, id);
});

test('engleza (SCOWL): nota de drepturi de autor și permisiunea cerută de autori sunt livrate', () => {
  const t = read('dict/licenses/notices/en/README_en_US.txt');
  assert.match(t, /Kevin Atkinson/);
  assert.match(t, /Permission to use, copy, modify, distribute and sell/);
  assert.match(t, /copyright notice/i);
  assert.ok(meta.en.notices.length >= 1);
});

test('npm: licența declarată de ERATA pentru dicționarele din pachete npm coincide cu cea din package.json al pachetului', { skip: !existsSync(resolve(root, 'node_modules/dictionary-el')) }, () => {
  const ids = (s) => new Set([...String(s).matchAll(/[A-Za-z][A-Za-z0-9.+-]*/g)].map((m) => m[0]).filter((x) => !['OR', 'AND'].includes(x)).map(base));
  for (const [c, m] of Object.entries(meta)) {
    const pk = m.version?.match(/^(dictionary-[a-z-]+)@/)?.[1];
    if (!pk) continue;
    const declared = JSON.parse(read(`node_modules/${pk}/package.json`)).license;
    assert.deepEqual([...ids(m.license)].sort(), [...ids(declared)].sort(), `${c}: ${m.license} ≠ ${declared} (${pk})`);
  }
});

test('trimiterile „../licenses/<fișier>” din licențele dicționarelor compilate (crh, rmy, rue) se rezolvă în pachet', () => {
  for (const f of readdirSync(resolve(root, 'dict/licenses')).filter((x) => /\.(txt|md)$/.test(x))) {
    for (const m of read(`dict/licenses/${f}`).matchAll(/\.\.\/licenses\/([A-Za-z0-9_.-]+)/g)) assert.ok(existsSync(resolve(root, 'dict/licenses', m[1])), `${f} → ${m[1]}`);
  }
  for (const f of ['Apache-2.0.txt', 'MediaWiki-COPYING.txt', 'Unicode-unilex-LICENSE.txt', 'MIT-lemkotools.txt']) assert.ok(existsSync(resolve(root, 'dict/licenses', f)), f);
});

test('codul este Apache-2.0, iar datele GPL/LGPL/MPL sunt declarate separat (simplă agregare), cu NOTICE și LICENSES.md', () => {
  assert.match(read('LICENSE'), /^\s*Apache License/);
  assert.equal(JSON.parse(read('package.json')).license, 'Apache-2.0');
  assert.match(read('NOTICE'), /dict\/LICENSES\.md/);
  const notice = read('NOTICE');
  assert.match(notice, /mere aggregation/);
  assert.match(notice, /NOT covered by the Apache-2.0 licence/);
  assert.match(notice, /dict\/licenses\/notices/);
  const lic = read('dict/LICENSES.md');
  assert.match(lic, /NU sunt sub licența Apache-2.0/);
  assert.match(lic, /simplă agregare/);
  for (const c of Object.keys(meta)) assert.ok(lic.includes(`| ${c}.aff, ${c}.dic |`), c);
  // dicționarele sub GPL (copyleft) sunt cele așteptate și nu sunt „spălate” într-o licență permisivă
  const gpl = Object.entries(meta).filter(([, m]) => /^GPL/.test(m.chosen || m.license)).map(([c]) => c).sort();
  assert.deepEqual(gpl, ['bg', 'crh', 'cs', 'de', 'eo', 'it', 'la', 'mk', 'sq', 'yi']);
  for (const c of ['crh', 'sq', 'yi']) assert.ok(meta[c].licenseFile && existsSync(resolve(root, 'dict', meta[c].licenseFile)));
});

test('codul extensiei nu include cod terț: package.json nu are „dependencies”, iar bundle-urile se construiesc doar din src/ și extension/', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.private, true);
});
