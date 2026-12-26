// Afirmațiile din PRIVACY.md (engleză) legate de cod și de manifest. Dacă una devine falsă, testul eșuează.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(resolve(root, p), 'utf8');
const priv = read('PRIVACY.md');
const base = JSON.parse(read('extension/manifest.base.json'));
const pkg = JSON.parse(read('package.json'));
const langs = JSON.parse(read('scripts/languages.json'));
const walk = (d) => readdirSync(resolve(root, d)).flatMap((f) => (statSync(resolve(root, d, f)).isDirectory() ? walk(`${d}/${f}`) : [`${d}/${f}`]));
const sources = [...walk('extension'), ...walk('src')].filter((f) => /\.js$/.test(f));

test('PRIVACY.md: versiunea și numărul de limbi corespund pachetului', () => {
  assert.match(priv, new RegExp(`Version: ${pkg.version.replace(/\./g, '\\.')} `));
  assert.match(priv, new RegExp(`dictionaries for all ${langs.length} languages`));
  assert.equal(base.version, pkg.version);
});

test('„fără cont, telemetrie, analitice, server”: în sursă doar cele două fetch din fundal și cel al căutării manuale de versiune', () => {
  const hits = [];
  for (const f of sources) {
    const s = read(f);
    for (const re of [/\bXMLHttpRequest\b/, /\bWebSocket\b/, /\bsendBeacon\b/, /\bEventSource\b/, /\bimportScripts\b/, /\bnew Function\b/, /\beval\(/, /\binnerHTML\b/, /\binsertAdjacentHTML\b/, /\bdocument\.write\b/, /\bstorage\.sync\b/, /\bstorage\.managed\b/, /\bchrome\.identity\b/, /\bapi\.identity\b/, /\bwebRequest\b/]) if (re.test(s.replace(/\/\/[^\n]*/g, ''))) hits.push(`${f}: ${re}`);
    if (/\bfetch\(/.test(s) && f !== 'extension/background.js' && f !== 'src/core/update.js') hits.push(`${f}: fetch(`);
  }
  assert.deepEqual(hits, []);
  assert.equal((read('extension/background.js').match(/\bfetch\(/g) || []).length, 2);
  const upd = read('src/core/update.js');
  assert.equal((upd.match(/\bfetch\(/g) || []).length, 1);
  assert.match(upd, /UPDATE_API = 'https:\/\/api\.github\.com\/repos\/chiuta\/ERATA\/'/);
  assert.match(upd, /fetch\(UPDATE_API \+ path, \{[^}]*credentials: 'omit'/);
  assert.match(priv, /only when you press/i);
});

test('căutarea unei versiuni noi pornește numai de la apăsarea butonului din popup', () => {
  const popup = read('extension/popup.js');
  assert.equal((popup.match(/checkForUpdate\(/g) || []).length, 1);
  assert.match(popup, /btn\.addEventListener\('click', async \(\) => \{[\s\S]*?await checkForUpdate\(/);
  for (const f of sources) if (f !== 'extension/popup.js' && f !== 'src/core/update.js') assert.ok(!/core\/update\.js|checkForUpdate/.test(read(f)), f);
});

test('„cererea de rețea doar spre localhost, doar la activare”: manifest fără host_permissions; permisiunea opțională cerută din setări', () => {
  assert.equal(base.host_permissions, undefined);
  assert.deepEqual(base.permissions, ['storage', 'activeTab']);
  const opt = read('extension/options.js');
  assert.match(opt, /permissions\.request\(\{ origins: \[origin\] \}\)/);
  assert.match(opt, /\['127\.0\.0\.1', 'localhost'\]\.includes\(u\.hostname\)/);
  const bg = read('extension/background.js');
  assert.match(bg, /localEndpoint\(cfg\.endpoint\)/);
  assert.match(bg, /permissions\.contains\(\{ origins: \[origin\] \}\)/);
  assert.match(bg, /redirect: 'error'/);
  assert.match(bg, /if \(u\.protocol !== 'http:'\)/);
});

test('„stocare locală, fără sincronizare”: setările se scriu doar în storage.local și IndexedDB', () => {
  const all = sources.map(read).join('\n');
  assert.ok(!/storage\.sync/.test(all));
  assert.ok(/storage\.local\.set/.test(all));
  assert.ok(!/localStorage|sessionStorage/.test(all.replace(/\/\/[^\n]*/g, '')));
});

test('„câmpurile de parolă, e-mail, card și data-erata=off nu se verifică”: logica există în scriptul de conținut', () => {
  const c = read('extension/content.js');
  assert.match(c, /data-erata="off"/);
  assert.match(c, /ty === 'password'/);
  assert.match(c, /cc-/);
  assert.match(c, /current-password/);
  assert.match(c, /new MutationObserver/); // „show password”: câmpul rămâne exclus
});

test('PRIVACY.md nu mai pretinde „nicio permisiune de rețea” fără nuanță', () => {
  assert.ok(!/requests \*\*no network permission\*\*\./.test(priv));
  assert.match(priv, /optional, localhost-only/);
  assert.match(priv, /redirect to any other address is refused/);
});
