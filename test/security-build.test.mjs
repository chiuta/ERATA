// Lanțul de livrare: pachetele ZIP construite (Chrome/Firefox/Safari). Construiește de două ori, în dosare temporare,
// și verifică reproductibilitatea, conținutul exact, manifestele, licențele însoțitoare și absența rețelei/telemetriei în cod.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync, readdirSync, existsSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { inflateRawSync, crc32 } from 'node:zlib';
import { auditManifest } from '../scripts/manifest-audit.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const meta = JSON.parse(readFileSync(resolve(root, 'dict/meta.json'), 'utf8'));
const TARGETS = ['chrome', 'firefox', 'safari'];
let tmp, A, B;

before(() => {
  tmp = mkdtempSync(resolve(tmpdir(), 'erata-build-'));
  A = resolve(tmp, 'a');
  B = resolve(tmp, 'b');
  for (const out of [A, B]) execFileSync(process.execPath, [resolve(root, 'scripts/build.mjs'), '--zip'], { cwd: tmpdir(), env: { ...process.env, ERATA_DIST: out }, stdio: 'pipe', maxBuffer: 64 << 20 });
});
after(() => tmp && rmSync(tmp, { recursive: true, force: true }));

const zipPath = (dir, t) => resolve(dir, `erata-${pkg.version}-${t}.zip`);
const sha = (b) => createHash('sha256').update(b).digest('hex');

/** Cititor ZIP minimal, independent de scriitor: validează structura, CRC-urile și căile. */
function readZip(file) {
  const buf = readFileSync(file);
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  assert.ok(e >= 0, 'fără EOCD');
  const n = buf.readUInt16LE(e + 10);
  let p = buf.readUInt32LE(e + 16);
  assert.equal(p + buf.readUInt32LE(e + 12), e, 'directorul central trebuie să se termine la EOCD');
  const out = [];
  for (let i = 0; i < n; i++) {
    assert.equal(buf.readUInt32LE(p), 0x02014b50);
    const method = buf.readUInt16LE(p + 10);
    const crc = buf.readUInt32LE(p + 16);
    const csize = buf.readUInt32LE(p + 20);
    const usize = buf.readUInt32LE(p + 24);
    const nl = buf.readUInt16LE(p + 28);
    const xl = buf.readUInt16LE(p + 30);
    const cl = buf.readUInt16LE(p + 32);
    const attr = buf.readUInt32LE(p + 38);
    const off = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nl);
    assert.equal(xl + cl, 0, `${name}: câmpuri extra`);
    assert.equal(buf.readUInt32LE(off), 0x04034b50);
    const lnl = buf.readUInt16LE(off + 26);
    assert.equal(buf.toString('utf8', off + 30, off + 30 + lnl), name, 'nume local ≠ nume central');
    const start = off + 30 + lnl + buf.readUInt16LE(off + 28);
    const raw = buf.subarray(start, start + csize);
    const data = method === 8 ? inflateRawSync(raw) : raw;
    assert.equal(data.length, usize, `${name}: dimensiune`);
    assert.equal(crc32(data), crc, `${name}: CRC`);
    out.push({ name, data, attr: attr >>> 16, date: [buf.readUInt16LE(p + 14), buf.readUInt16LE(p + 12)] });
    p += 46 + nl;
  }
  return out;
}

test('reproductibil: două construcții succesive dau ZIP-uri identice bit cu bit', () => {
  for (const t of TARGETS) assert.equal(sha(readFileSync(zipPath(A, t))), sha(readFileSync(zipPath(B, t))), t);
});

test('integritate ZIP: CRC-uri valide, căi sigure (fără zip-slip), sortate, fără directoare, drepturi și date fixe', () => {
  for (const t of TARGETS) {
    const es = readZip(zipPath(A, t));
    const names = es.map((x) => x.name);
    assert.deepEqual(names, [...names].sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b))), 'sortate');
    assert.equal(new Set(names).size, names.length, 'fără duplicate');
    for (const x of es) {
      assert.ok(!x.name.endsWith('/'), `director: ${x.name}`);
      assert.ok(!/(^|\/)\.\.?(\/|$)|^\/|\\|\0|^[A-Za-z]:/.test(x.name), `cale nesigură: ${x.name}`);
      assert.equal(x.attr, 0o100644, `${x.name}: drepturi`);
      assert.deepEqual(x.date, [0x21, 0], `${x.name}: dată fixă`);
    }
  }
});

test('conținut exact: doar codul construit, dict/ (dicționare + licențe), icoane, _locales, LICENSE, NOTICE; nimic în plus', () => {
  const top = new Set(['LICENSE', 'NOTICE', 'manifest.json', 'background.js', 'content.js', 'popup.js', 'options.js', 'studio.js', 'popup.html', 'options.html', 'studio.html', 'ui.css']);
  for (const t of TARGETS) {
    const es = readZip(zipPath(A, t));
    const dict = new Set(['dict/LICENSES.md', 'dict/meta.json']);
    for (const c of Object.keys(meta)) for (const ext of ['aff', 'dic']) dict.add(`dict/${c}.${ext}`);
    for (const m of Object.values(meta)) for (const f of [m.licenseFile, m.sourceFile, ...(m.notices || []).map((n) => n.file)]) if (f) dict.add(`dict/${f}`);
    for (const x of es) {
      const n = x.name;
      if (top.has(n)) continue;
      if (/^icons\/(16|32|48|128)\.png$/.test(n)) continue;
      if (/^_locales\/[a-z]{2,3}(_[A-Z]{2})?\/messages\.json$/.test(n)) continue;
      if (dict.has(n)) continue;
      if (/^dict\/licenses\/texts\/(GPL-2\.0|GPL-3\.0|LGPL-2\.1|LGPL-3\.0|MPL-1\.1|MPL-2\.0|MIT)\.txt$/.test(n)) continue;
      assert.fail(`${t}: fișier neașteptat în pachet: ${n}`);
    }
    const names = new Set(es.map((x) => x.name));
    for (const f of [...top, ...dict]) assert.ok(names.has(f), `${t}: lipsește ${f}`);
    // nicio sursă mare nefolosită: tot ce nu e dicționar are sub 1 MB
    for (const x of es) if (!x.name.startsWith('dict/')) assert.ok(x.data.length < 1_500_000, `${x.name}: ${x.data.length} octeți`);
    // LICENSE și NOTICE sunt cele din depozit
    assert.equal(es.find((x) => x.name === 'LICENSE').data.toString(), readFileSync(resolve(root, 'LICENSE'), 'utf8'));
    assert.equal(es.find((x) => x.name === 'NOTICE').data.toString(), readFileSync(resolve(root, 'NOTICE'), 'utf8'));
    // dicționarele din pachet sunt cele verificate prin SHA-256 în meta.json
    for (const [c, m] of Object.entries(meta)) {
      assert.equal(sha(es.find((x) => x.name === `dict/${c}.aff`).data), m.files.aff, `${t}/${c}.aff`);
      assert.equal(sha(es.find((x) => x.name === `dict/${c}.dic`).data), m.files.dic, `${t}/${c}.dic`);
    }
  }
});

test('manifeste: politică de permisiuni minime pentru Chrome, Firefox și Safari', () => {
  for (const t of TARGETS) {
    const m = JSON.parse(readZip(zipPath(A, t)).find((x) => x.name === 'manifest.json').data.toString());
    assert.deepEqual(auditManifest(m, t, pkg.version), [], t);
    assert.deepEqual(m.permissions, ['storage', 'activeTab']);
    assert.equal(m.host_permissions, undefined);
    assert.equal(m.web_accessible_resources, undefined);
    assert.equal(m.externally_connectable, undefined);
    const opt = [...(m.optional_permissions || []), ...(m.optional_host_permissions || [])];
    assert.deepEqual(opt.sort(), ['http://127.0.0.1/*', 'http://localhost/*']);
    assert.equal(m.content_scripts.length, 1);
    assert.deepEqual(m.content_scripts[0].js, ['content.js']);
  }
  const f = JSON.parse(readFileSync(resolve(A, 'firefox/manifest.json'), 'utf8'));
  assert.deepEqual(f.browser_specific_settings.gecko.data_collection_permissions, { required: ['none'] });
});

test('politica de manifest respinge abaterile (host_permissions, CSP slab, web_accessible_resources…)', () => {
  const ok = JSON.parse(readFileSync(resolve(A, 'chrome/manifest.json'), 'utf8'));
  assert.deepEqual(auditManifest(ok, 'chrome', pkg.version), []);
  const bad = (f) => auditManifest(f(structuredClone(ok)), 'chrome', pkg.version);
  assert.ok(bad((m) => ((m.host_permissions = ['<all_urls>']), m)).length);
  assert.ok(bad((m) => (m.permissions.push('tabs'), m)).length);
  assert.ok(bad((m) => (m.permissions.push('history'), m)).length);
  assert.ok(bad((m) => ((m.web_accessible_resources = [{ resources: ['*'], matches: ['<all_urls>'] }]), m)).length);
  assert.ok(bad((m) => ((m.optional_host_permissions = ['https://*/*']), m)).length);
  assert.ok(bad((m) => ((m.content_security_policy.extension_pages += " 'unsafe-eval'"), m)).length);
  assert.ok(bad((m) => ((m.content_security_policy.extension_pages = m.content_security_policy.extension_pages.replace("script-src 'self'", "script-src 'self' https://cdn.example")), m)).length);
  assert.ok(bad((m) => ((m.content_security_policy.extension_pages += ' https://evil.example'), m)).length);
  // api.github.com e permis doar în connect-src și doar exact
  const csp = (f) => bad((m) => ((m.content_security_policy.extension_pages = f(m.content_security_policy.extension_pages)), m)).length;
  assert.ok(ok.content_security_policy.extension_pages.includes("connect-src 'self' http://127.0.0.1:* http://localhost:* https://api.github.com"));
  assert.ok(csp((c) => c.replace("script-src 'self'", "script-src 'self' https://api.github.com")));
  assert.ok(csp((c) => c.replace("img-src 'self'", "img-src 'self' https://api.github.com")));
  assert.ok(csp((c) => c.replace('https://api.github.com', 'https://api.github.com.evil.example')));
  assert.ok(csp((c) => c.replace('https://api.github.com', 'https://api.github.com:*')));
  assert.ok(csp((c) => c.replace('https://api.github.com', 'https://*.github.com')));
  assert.ok(csp((c) => c.replace('https://api.github.com', 'https:')));
  assert.ok(bad((m) => ((m.content_security_policy.extension_pages = m.content_security_policy.extension_pages.replace("default-src 'none'; ", '')), m)).length);
  assert.ok(bad((m) => ((m.content_scripts[0].world = 'MAIN'), m)).length);
  assert.ok(bad((m) => ((m.externally_connectable = { matches: ['*://*/*'] }), m)).length);
  assert.ok(bad((m) => ((m.version = '9.9.9'), m)).length);
});

const listJs = (dir) => readdirSync(dir).filter((f) => f.endsWith('.js'));
test('cod livrat: rețea doar spre LLM-ul local și (la apăsare) api.github.com; fără eval/innerHTML/telemetrie/stocare sincronizată', () => {
  const banned = ['eval(', 'new Function', 'importScripts', 'WebSocket', 'sendBeacon', 'XMLHttpRequest', 'EventSource', 'innerHTML', 'insertAdjacentHTML', 'outerHTML', 'document.write', 'createContextualFragment', 'DOMParser', 'localStorage', 'sessionStorage', 'storage.sync', 'storage.managed', '.identity', '.cookies', 'webRequest', 'declarativeNetRequest', 'executeScript', 'scripting.', 'import(', 'new Worker', 'SharedWorker', 'navigator.serviceWorker', 'RTCPeerConnection', 'WebTransport'];
  for (const t of TARGETS) {
    const dir = resolve(A, t);
    for (const f of listJs(dir)) {
      const s = readFileSync(resolve(dir, f), 'utf8');
      for (const b of banned) assert.ok(!s.includes(b), `${t}/${f} conține „${b}”`);
      const fetches = s.split('fetch(').length - 1;
      if (f === 'background.js') assert.equal(fetches, 2, 'background: exact două fetch (resurse proprii + LLM local)');
      else if (f === 'popup.js') assert.equal(fetches, 1, 'popup: exact un fetch (căutarea manuală a unei versiuni noi)');
      else assert.equal(fetches, 0, `${t}/${f}: fetch(`);
      if (f !== 'background.js' && f !== 'options.js') assert.ok(!s.includes('indexedDB'), `${f}: indexedDB`);
      const urls = new Set(s.match(/https?:\/\/[^\s"'`)<>\\]+/g) || []);
      const UPDATE_URLS = f === 'popup.js' ? ['https://api.github.com/repos/chiuta/ERATA/', 'https://github.com/chiuta/ERATA/releases'] : [];
      for (const u of urls) assert.ok(u === 'https://github.com/chiuta/ERATA/issues' || UPDATE_URLS.includes(u) || /^http:\/\/(127\.0\.0\.1|localhost)(?::\d+)?(\/[\w/.-]*)?$/.test(u), `${t}/${f}: adresă externă ${u}`);
    }
    for (const f of ['popup.html', 'options.html', 'studio.html', 'ui.css']) {
      const s = readFileSync(resolve(dir, f), 'utf8');
      assert.ok(!/https?:\/\//.test(s), `${f}: adresă externă`);
      assert.ok(!/<script(?![^>]*\bsrc=)/i.test(s), `${f}: script inline`);
      assert.ok(!/\son\w+\s*=/i.test(s), `${f}: handler inline`);
      assert.ok(!/<(iframe|object|embed|link[^>]+rel=["']?(?:prefetch|preconnect))/i.test(s), `${f}: element de rețea`);
    }
  }
});

test('fundalul livrat conține apărarea: expeditor, redirect:error, doar http local', () => {
  const s = readFileSync(resolve(A, 'chrome/background.js'), 'utf8');
  assert.ok(/redirect:"error"/.test(s));
  assert.ok(/credentials:"omit"/.test(s));
  assert.ok(/http:/.test(s));
});

test('niciun cod terț în pachet (verificat și de scripts/build.mjs prin metafile)', () => {
  const b = readFileSync(resolve(root, 'scripts/build.mjs'), 'utf8');
  assert.match(b, /metafile: true/);
  assert.match(b, /node_modules/);
  for (const t of TARGETS) for (const f of listJs(resolve(A, t))) assert.ok(!/node_modules/.test(readFileSync(resolve(A, t, f), 'utf8')), `${f}: cale node_modules în pachet`);
});

test('dosarele construite sunt exact conținutul ZIP-urilor', () => {
  for (const t of TARGETS) {
    const walk = (d, rel = '') => readdirSync(d).flatMap((f) => (statSync(resolve(d, f)).isDirectory() ? walk(resolve(d, f), `${rel}${f}/`) : [`${rel}${f}`]));
    assert.deepEqual(walk(resolve(A, t)).sort(), readZip(zipPath(A, t)).map((x) => x.name).sort());
  }
  assert.ok(existsSync(zipPath(A, 'chrome')));
});
