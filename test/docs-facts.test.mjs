// Afirmațiile din documentație față de realitatea datelor și a codului (README, site, _locales, interfață).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { RULE_PACKS } from '../src/core/rules/index.js';

const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const langs = JSON.parse(read('scripts/languages.json'));
const meta = JSON.parse(read('dict/meta.json'));
const pkg = JSON.parse(read('package.json'));
const readmeOf = c => (c === 'en' ? 'README.md' : `README.${c}.md`);

function allDocs() {
  const out = ['CHANGELOG.md', 'PRIVACY.md', 'CLEANROOM.md', 'docs/COMPARISON.md', 'docs/SAFARI.md', 'docs/index.src.html'];
  for (const l of langs) out.push(readmeOf(l.code), `docs/i18n/${l.code}.js`, `extension/i18n/${l.code}.js`);
  for (const l of langs.filter(l => l.code !== 'en'))
    for (const d of ['CHANGELOG', 'PRIVACY', 'CLEANROOM', 'COMPARISON', 'SAFARI']) out.push(`docs/l10n/${l.code}/${d}.md`);
  return out;
}

test('tabelul de limbi din README (27 de traduceri) = dict/meta.json și numărul real de reguli', () => {
  for (const l of langs) {
    const rows = read(readmeOf(l.code)).split('\n').filter(x => /^\| .*\((\w+)\) \|/.test(x));
    assert.equal(rows.length, 27, `${l.code}: 27 de rânduri`);
    for (const r of rows) {
      const c = r.split('|').map(s => s.trim());
      const code = c[1].match(/\((\w+)\)/)[1];
      const keys = Object.keys(meta).filter(k => k === code || (code === 'en' && k === 'en-GB') || (code === 'pt' && k === 'pt-PT'));
      for (const k of keys) {
        assert.ok(c[4].includes(meta[k].date), `${l.code}/${code}: data ${meta[k].date}`);
        if (meta[k].chosen) assert.ok(c[5].includes(meta[k].chosen), `${l.code}/${code}: licența ${meta[k].chosen}`);
        if (code !== 'de' && !/^construit/.test(meta[k].version)) assert.ok(c[3].includes(meta[k].version.replace(/ completări /, ' ')), `${l.code}/${code}: versiunea ${meta[k].version}`);
      }
      assert.equal(+c[7], RULE_PACKS[code].rules.length, `${l.code}/${code}: număr de reguli`);
    }
  }
});

test('fără litere din alfabete diferite în același cuvânt (omoglife) și fără căi locale în documentație', () => {
  const sc = ch => ['Latin', 'Cyrillic', 'Greek', 'Armenian', 'Hebrew'].find(s => new RegExp(`\\p{Script=${s}}`, 'u').test(ch));
  for (const f of allDocs()) {
    const t = read(f);
    for (const m of t.matchAll(/[\p{L}\p{M}]{2,}/gu)) {
      const set = new Set([...m[0]].map(sc).filter(Boolean));
      assert.ok(set.size < 2, `${f}: cuvânt cu alfabete amestecate: ${m[0]}`);
    }
    assert.doesNotMatch(t, /\/home\/claude|\/Users\/|C:\\Users/, `${f}: cale locală`);
  }
});

test('comanda Safari din README și de pe site folosește dist/safari (țintă proprie), nu dist/chrome', () => {
  for (const l of langs) {
    assert.match(read(readmeOf(l.code)), /safari-web-extension-converter dist\/safari/);
    assert.match(read(`docs/i18n/${l.code}.js`), /safari-web-extension-converter dist\/safari/);
    assert.doesNotMatch(read(`docs/i18n/${l.code}.js`), /safari-web-extension-converter dist\/chrome/);
  }
});

test('versiunea de pe pagina de prezentare și din textele ei = package.json', () => {
  const v = pkg.version;
  const src = read('docs/index.src.html');
  assert.ok(src.includes(`<strong>ERATA ${v}</strong>`), 'subsol');
  assert.ok(src.includes(`>Version ${v}<`), 'insignă');
  assert.doesNotMatch(src, /\b0\.[0-4]\.\d\b/, 'nicio versiune veche în șablon');
  for (const l of langs) assert.ok(read(`docs/i18n/${l.code}.js`).includes(v), `${l.code}: versiunea ${v}`);
});

test('pagina docs/index.html este la zi față de șablon și traduceri (rulează node scripts/build-site.mjs)', () => {
  const before = read('docs/index.html');
  execFileSync(process.execPath, ['scripts/build-site.mjs'], { cwd: new URL('../', import.meta.url), stdio: 'pipe' });
  assert.equal(read('docs/index.html'), before, 'docs/index.html nu e regenerat');
});

test('pagina de prezentare: meta, canonical, .nojekyll, CNAME, noscript, hreflang nu se aplică (o singură adresă)', () => {
  const src = read('docs/index.src.html');
  assert.match(src, /<html lang="en">/);
  for (const re of [/<link rel="canonical" href="https:\/\/erata\.chiuta\.ro\/">/, /property="og:title"/, /property="og:description"/, /property="og:image" content="https:\/\/erata\.chiuta\.ro\/icon-128\.png"/, /name="twitter:card"/, /<noscript>/, /name="viewport"/])
    assert.match(src, re);
  assert.ok(existsSync(new URL('docs/.nojekyll', root)));
  assert.ok(existsSync(new URL('docs/icon-128.png', root)));
  assert.equal(read('docs/CNAME').trim(), 'erata.chiuta.ro');
  assert.match(src, /Safari support is experimental\./);
});

test('stil: panoul Aa și săgeata sus folosesc proprietăți logice (RTL) și anteturile nu depășesc la 320 px', () => {
  const src = read('docs/index.src.html');
  assert.match(src, /#a11y\{[^}]*inset-inline-end/);
  assert.match(src, /#totop\{[^}]*inset-inline-end/);
  assert.match(src, /\.tools\{[^}]*flex-wrap:wrap/);
  assert.doesNotMatch(src, /text-align:left/);
});

test('interfață: nota despre modelul local spune că adresa trebuie să fie locală (nu „de preferat”)', async () => {
  for (const l of langs) {
    const s = (await import(`../extension/i18n/${l.code}.js`)).default;
    assert.match(s.llm_note, /localhost/);
    assert.match(s.llm_note, /127\.0\.0\.1/, `${l.code}: llm_note trebuie să precizeze 127.0.0.1`);
  }
  const en = (await import('../extension/i18n/en.js')).default;
  assert.doesNotMatch(en.llm_note, /preferabl/i);
});

test('_locales: descrierea nu mai enumeră cinci limbi și menționează cele 27', () => {
  for (const d of readdirSync(new URL('extension/_locales/', root))) {
    const m = JSON.parse(read(`extension/_locales/${d}/messages.json`));
    assert.doesNotMatch(m.extDesc.message, /ro, en, fr, es, pt/, d);
    assert.match(m.extDesc.message, /27/, d);
  }
});

test('termeni consecvenți: „Fix all” și Text Studio din interfață apar la fel în README și pe site', async () => {
  for (const l of langs) {
    const ui = (await import(`../extension/i18n/${l.code}.js`)).default;
    const site = read(`docs/i18n/${l.code}.js`).toLowerCase(), rd = read(readmeOf(l.code)).toLowerCase();
    for (const k of ['fix_all', 'studio']) {
      const v = ui[k].replace(/[.…]+$/, '').toLowerCase();
      assert.ok(site.includes(v), `${l.code}: ${k} „${ui[k]}” lipsește de pe site`);
      assert.ok(rd.includes(v), `${l.code}: ${k} „${ui[k]}” lipsește din README`);
    }
  }
});

test('lista dicționarelor „numai GPL” din README și CHANGELOG = dict/meta.json', () => {
  const gpl = [...new Set(Object.entries(meta).filter(([, m]) => /^GPL/.test(m.chosen || m.license)).map(([k]) => k.split('-')[0]))].sort();
  for (const f of ['README.md', 'CHANGELOG.md']) {
    const m = read(f).match(/\(((?:[a-z]{2,3}, )+[a-z]{2,3})\)(?= and ship| are shipped| and are shipped)/);
    assert.ok(m, `${f}: lista GPL-only nu a fost găsită`);
    assert.deepEqual(m[1].split(', ').sort(), gpl, `${f}: lista GPL-only`);
  }
  for (const l of langs.filter(l => l.code !== 'en'))
    for (const f of [readmeOf(l.code), `docs/l10n/${l.code}/CHANGELOG.md`]) assert.ok(read(f).includes(`(${read('README.md').match(/GPL-only \(([^)]*)\)/)[1]})`), `${f}: lista GPL-only`);
});
