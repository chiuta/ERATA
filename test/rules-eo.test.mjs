// Teste pentru pachetul de reguli «eo» (Esperanto): pentru fiecare regulă, propoziții greșite (cu poziție și corecție)
// și propoziții corecte apropiate, din setul etichetat test/eval/cases/eo.mjs; plus un text corect lung, fără alarme.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata } from '../src/core/engine.js';
import { tokenize } from '../src/core/text.js';
import { eoPack, eoRules } from '../src/core/rules/eo.js';
import cases from './eval/cases/eo.mjs';

const LANG = 'eo';
const PREFIX = 'EO_';
const dir = resolve(dirname(fileURLToPath(import.meta.url)), '../dict');
const e = new Erata({
  loadDict: async (n) => (existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null),
});
const check = async (t) => (await e.check(t, { lang: LANG, ui: 'en' })).matches;
const applyAll = (t, ms) => [...ms].sort((a, b) => b.o - a.o).reduce((s, m) => s.slice(0, m.o) + m.r[0] + s.slice(m.o + m.l), t);
const show = (t, ms) => ms.map((m) => `${m.id}:«${t.slice(m.o, m.o + m.l)}»→${JSON.stringify(m.r)}`).join(' | ');

/** Rulează regulile direct, cu un context minimal, și întoarce potrivirile brute (cu obiectul-mesaj întreg). */
function rawMatches(text) {
  const tokens = tokenize(text);
  const out = [];
  const ctx = { text, tokens, words: tokens.filter((t) => t.type === 'word'), lang: LANG, pack: eoPack, opts: {}, spell: () => true, protectedAt: () => false, add: (m) => out.push({ ...m, id: m.id || ctx.ruleId }) };
  for (const r of eoRules) {
    ctx.ruleId = r.id;
    ctx.cat = r.cat;
    r.run(ctx);
  }
  return out;
}

test(`${LANG}: convenții — id-uri cu prefix, categorii valide, pachet complet`, () => {
  const cats = new Set(['spelling', 'grammar', 'punctuation', 'typography', 'style']);
  for (const r of eoRules) {
    assert.ok(r.id.startsWith(PREFIX), `id fără prefix: ${r.id}`);
    assert.ok(cats.has(r.cat), `categorie necunoscută: ${r.cat}`);
  }
  assert.ok(eoPack.abbr instanceof Set && eoPack.abbr.size > 0);
  assert.ok(eoPack.repeatOk instanceof Set && eoPack.repeatOk.size > 0);
  const n = Object.keys(cases.rules).length;
  assert.ok(n >= 8 && n <= 15, `număr de reguli: ${n}`);
});

for (const [id, spec] of Object.entries(cases.rules)) {
  test(`${id}: ≥3 greșite detectate (poziție + corecție), ≥3 corecte fără alarmă, mesaj în ro/en/${LANG}`, async () => {
    assert.ok(spec.bad.length >= 3, 'cel puțin 3 exemple greșite');
    assert.ok(spec.good.length >= 3, 'cel puțin 3 exemple corecte');
    for (const [text, at, fixed, nth = 0] of spec.bad) {
      const all = await check(text);
      const M = all.filter((m) => m.id === id);
      let pos = -1;
      for (let k = 0; k <= nth; k++) pos = text.indexOf(at, pos + 1);
      assert.ok(pos >= 0, `fragmentul «${at}» lipsește din: ${text}`);
      const hit = M.filter((m) => m.o < pos + at.length && m.o + m.l > pos);
      assert.ok(hit.length >= 1, `nedetectat ${id} la «${at}» în: ${text} [${show(text, all)}]`);
      assert.equal(M.length, hit.length, `alarme ${id} în plus în: ${text} [${show(text, M)}]`);
      if (fixed !== undefined) assert.equal(applyAll(text, M), fixed, `corecție greșită pentru: ${text}`);
      // mesajul există în toate cele trei limbi
      const raw = rawMatches(text).filter((m) => m.id === id);
      assert.ok(raw.length >= 1, `regula nu a rulat direct: ${text}`);
      for (const m of raw) for (const k of ['ro', 'en', LANG]) assert.ok(typeof m.msg[k] === 'string' && m.msg[k].length > 3, `mesaj «${k}» lipsă la ${id}`);
    }
    for (const text of spec.good) {
      const M = (await check(text)).filter((m) => m.id === id);
      assert.deepEqual(M.map((m) => text.slice(m.o, m.o + m.l)), [], `alarmă falsă ${id} în: ${text}`);
    }
  });
}

test(`${LANG}: frazele corecte din set nu declanșează NICIO regulă a limbii`, async () => {
  for (const spec of Object.values(cases.rules)) {
    for (const text of spec.good) {
      const M = (await check(text)).filter((m) => m.id.startsWith(PREFIX));
      assert.equal(show(text, M), '', `alarmă falsă în: ${text}`);
    }
  }
});

const CORRECT = `Estimata sinjorino Novak, mi dankas vin pro via letero de la pasinta semajno. Bedaŭrinde mi ne povos ĉeesti la kunvenon en marto, ĉar mi devos vojaĝi al Vieno pro laboro. Ĉu eblas prokrasti nian renkontiĝon ĝis la sekva monato?
Hieraŭ vespere ni sidis en la ĝardeno kaj parolis pri ĉio. Mia frato rakontis, ke li vidis du grandajn birdojn super la lago. «Kiel bela estas la mondo!» li diris, kaj neniu kontraŭdiris. Poste ni manĝis freŝan panon kun fromaĝo kaj trinkis iom da teo. Dank’ al la varma vetero ni restis ekstere ĝis malfrua nokto.
La urbo ŝanĝiĝas rapide, sed multaj homoj ankoraŭ preferas la malnovajn kutimojn. Mi mem opinias, ke oni devas lerni ion novan ĉiutage: libro estas bona amiko, kaj ĉi tiu amiko neniam trompas. Se morgaŭ la suno brilos, mi iros al la arbaro kun miaj tri hundoj, kaj tie mi legos la novan romanon de mia plej ŝatata verkisto. La vivo estas mallonga; tial mi provas uzi ĝin saĝe kaj ĝoje.`;

test(`${LANG}: text corect de peste 120 de cuvinte, registre variate — 0 alarme ale regulilor limbii`, async () => {
  const words = CORRECT.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || [];
  assert.ok(words.length >= 120, `textul are doar ${words.length} cuvinte`);
  for (const para of CORRECT.split('\n').filter((p) => p.trim())) {
    const M = (await check(para)).filter((m) => m.id.startsWith(PREFIX));
    assert.equal(show(para, M), '', 'alarme false pe textul corect');
  }
  const whole = (await check(CORRECT)).filter((m) => m.id.startsWith(PREFIX));
  assert.equal(show(CORRECT, whole), '');
});

test('eo: sistemul x — acceptat de corectorul ortografic, convertit sigur și idempotent', async () => {
  const t = 'Cxiuj homoj ankaux mangxas.';
  const ms = await check(t);
  assert.deepEqual(ms.filter((m) => m.id === 'SPELLING').map((m) => t.slice(m.o, m.o + m.l)), [], 'formele în sistemul x nu sunt greșeli de ortografie');
  const a = await e.fixAll(t, { lang: LANG });
  const out = a.edits.filter((x) => x.id.startsWith(PREFIX)).sort((x, y) => y.offset - x.offset).reduce((s, x) => s.slice(0, x.offset) + x.replacement + s.slice(x.offset + x.length), t);
  assert.equal(out, 'Ĉiuj homoj ankaŭ manĝas.');
  assert.deepEqual((await e.fixAll(out, { lang: LANG })).edits.filter((x) => x.id.startsWith(PREFIX)), []);
});
