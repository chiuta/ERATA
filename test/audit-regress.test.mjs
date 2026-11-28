// Regresii găsite de auditul adversarial (motor, evaluare, dicționare). Fiecare test descrie defectul pe care îl acoperă.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Erata, LIMITS } from '../src/core/engine.js';
import { applyEdits } from './eval/lib.mjs';
import { CASE_LANGS, loadCases } from './eval/cases/index.mjs';
import { nthIndexOf } from './eval/evaluate.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = resolve(root, 'dict');
const mk = (opts = {}) =>
  new Erata({
    ...opts,
    loadDict: async (n) => (existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null),
  });
const e = mk();
const ids = async (t, l) => (await e.check(t, { lang: l, ui: 'en' })).matches.map((m) => m.id);
const fix = async (t, l) => applyEdits(t, (await e.fixAll(t, { lang: l })).edits.map((x) => ({ offset: x.offset, length: x.length, replacement: x.replacement })));

test('de: ghilimelele corecte „…“ nu sunt semnalate (WRONG_OPEN_QUOTE lua “ de închidere drept “ de deschidere)', async () => {
  for (const t of ['Das ist „gut“.', 'Er sagte „test“, und ging.', 'Sie las „Faust“ und „Egmont“.']) {
    assert.ok(!(await ids(t, 'de')).includes('WRONG_OPEN_QUOTE'), t);
    assert.equal(await fix(t, 'de'), t, `fixAll nu are voie să strice ${t}`);
  }
  // deschiderea englezească “ rămâne semnalată
  assert.ok((await ids('Er sagte “gut“ und ging.', 'de')).includes('WRONG_OPEN_QUOTE'));
  assert.ok((await ids('“Gut“, sagte er.', 'de')).includes('WRONG_OPEN_QUOTE'));
});

test('apostroful tipografic (’) este echivalent cu cel drept în toate dicționarele (it, pt, de, crh, sr, rue, rmy)', async () => {
  const cases = [['it', "l’amico un’altra dell’amico"], ['it', "Un’amica."], ['pt', 'd’Abadia'], ['rue', 'об’єднані'], ['crh', 'URL’ni']];
  for (const [l, t] of cases) {
    const spell = (await e.check(t, { lang: l, ui: 'en' })).matches.filter((m) => m.id === 'SPELLING');
    assert.deepEqual(spell, [], `${l}: ${t}`);
  }
  // sugestiile păstrează apostroful tipografic al cuvântului scris greșit
  const s = await e.suggest('dell’amicoo', { lang: 'it' });
  assert.ok(s.suggestions.some((x) => x.text === 'dell’amico'), JSON.stringify(s.suggestions));
});

test('fixAll este un punct fix pentru IT_ELISIONE și UNIT_SPACE (propria corecție nu produce o nouă alarmă)', async () => {
  const a = await fix('Un amica e 16GB.', 'it');
  assert.deepEqual(await ids(a, 'it'), [], a);
  assert.equal(await fix(a, 'it'), a);
  for (const l of ['ro', 'en', 'fr', 'de', 'it']) {
    const t = await fix('Are 16GB și 5 GHz, 100MB/s.', l);
    assert.equal(await fix(t, l), t, `${l}: ${t}`);
    assert.ok(!/\d(GB|GHz|MB)/.test(t), t);
  }
});

test('timp liniar: expresii regulate pe un „cuvânt” lung (LA_ENCLITICA_QUE, EL_LATINIKA erau pătratice)', async () => {
  const eng = mk();
  for (const l of ['la', 'el']) await eng.check('test', { lang: l });
  const big = 'б'.repeat(60000) + ' ' + 'aб'.repeat(30000) + ' ' + 'אב'.repeat(20000);
  for (const l of ['la', 'el']) {
    const t0 = performance.now();
    await eng.check(big, { lang: l });
    const dt = performance.now() - t0;
    assert.ok(dt < 2500, `${l}: ${Math.round(dt)} ms`);
  }
});

test('LRU: bugetul de memorie în caractere limitează dicționarele mari chiar sub plafonul pe număr', async () => {
  const prev = LIMITS.maxDictChars;
  LIMITS.maxDictChars = 14_000_000;
  try {
    const eng = mk({ maxDicts: 8, maxDictsHard: 8 });
    for (const l of ['de', 'pl', 'cs', 'sk']) await eng.check('Das ist ein Test.', { lang: l, ui: 'en' });
    const sizes = (n) => statSync(`${dir}/${n}.aff`).size + statSync(`${dir}/${n}.dic`).size;
    const loaded = eng.loadedDicts();
    assert.ok(loaded.length < 4, loaded.join());
    assert.ok(loaded.includes('sk'), 'ultimul folosit rămâne');
    assert.ok(loaded.reduce((s, n) => s + sizes(n), 0) <= 14_500_000);
    // un dicționar mai mare decât bugetul se încarcă totuși (limba curentă nu rămâne fără dicționar)
    LIMITS.maxDictChars = 1000;
    assert.ok(!(await eng.check('Ich habe einen Fehlr gemacht.', { lang: 'de', ui: 'en' })).matches.some((m) => m.o < 0));
  } finally {
    LIMITS.maxDictChars = prev;
  }
});

test('seturile de evaluare: fiecare fragment „at” cu apariția nth (de la 0, sau de la 1 la seturile cu nth1) există în text; fără cazuri duplicate', async () => {
  const problems = [];
  for (const l of CASE_LANGS) {
    const spec = await loadCases(l);
    for (const [id, r] of Object.entries(spec.rules)) {
      for (const [t, at, , nth] of r.bad || []) {
        try {
          nthIndexOf(t, at, nth, spec.nth1 ? 1 : 0);
        } catch (err) {
          problems.push(`${l} ${id}: ${err.message}`);
        }
      }
      const keys = (r.bad || []).map((x) => `${x[0]}\u0001${x[1]}\u0001${x[3] ?? ''}`);
      if (new Set(keys).size !== keys.length) problems.push(`${l} ${id}: caz duplicat`);
    }
  }
  assert.deepEqual(problems, []);
});

test('dict/: meta.json, fișiere, licențe și LICENSES.md consecvente (fără rețea); nimic nu depășește limita GitHub', () => {
  const out = execFileSync(process.execPath, [resolve(root, 'scripts/fetch-dicts.mjs'), '--verify'], { encoding: 'utf8' });
  assert.match(out, /consecvent/);
  for (const f of readdirSync(dir)) assert.ok(statSync(`${dir}/${f}`).size < 90 * 1024 * 1024, `${f} prea mare pentru GitHub`);
  const gi = readFileSync(resolve(root, '.gitignore'), 'utf8');
  assert.ok(!/^dict\//m.test(gi), 'dicționarele sunt versionate în depozit');
  const meta = JSON.parse(readFileSync(`${dir}/meta.json`, 'utf8'));
  for (const [c, m] of Object.entries(meta)) {
    assert.ok(m.sha256?.aff && m.sha256?.dic && m.files?.aff && m.files?.dic, `${c}: sha256`);
    assert.match(m.date, /^\d{4}-\d\d-\d\d$/, c);
  }
  for (const k of ['GPL-2.0', 'GPL-3.0', 'LGPL-2.1', 'LGPL-3.0', 'MPL-1.1', 'MPL-2.0', 'MIT']) assert.ok(existsSync(`${dir}/licenses/texts/${k}.txt`), `textul licenței ${k}`);
});
