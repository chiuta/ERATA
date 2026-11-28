// Teste pentru pachetul de reguli «de» (Deutsch): pentru fiecare regulă, propoziții greșite (cu poziție și corecție)
// și propoziții corecte apropiate, din setul etichetat test/eval/cases/de.mjs; plus un text corect lung, fără alarme.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata } from '../src/core/engine.js';
import { tokenize } from '../src/core/text.js';
import { dePack, deRules } from '../src/core/rules/de.js';
import cases from './eval/cases/de.mjs';

const LANG = 'de';
const PREFIX = 'DE_';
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
  const ctx = { text, tokens, words: tokens.filter((t) => t.type === 'word'), lang: LANG, pack: dePack, opts: {}, spell: () => true, protectedAt: () => false, add: (m) => out.push({ ...m, id: m.id || ctx.ruleId }) };
  for (const r of deRules) {
    ctx.ruleId = r.id;
    ctx.cat = r.cat;
    r.run(ctx);
  }
  return out;
}

test(`${LANG}: convenții — id-uri cu prefix, categorii valide, pachet complet`, () => {
  const cats = new Set(['spelling', 'grammar', 'punctuation', 'typography', 'style']);
  for (const r of deRules) {
    assert.ok(r.id.startsWith(PREFIX), `id fără prefix: ${r.id}`);
    assert.ok(cats.has(r.cat), `categorie necunoscută: ${r.cat}`);
  }
  assert.ok(dePack.abbr instanceof Set && dePack.abbr.size > 0);
  assert.ok(dePack.repeatOk instanceof Set && dePack.repeatOk.size > 0);
  const n = Object.keys(cases.rules).length;
  assert.ok(n >= 10 && n <= 15, `număr de reguli: ${n}`);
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

const CORRECT = `Sehr geehrte Frau Schneider, vielen Dank für Ihre Nachricht vom Montag. Ich habe mich sehr gefreut, dass Sie sich so schnell gemeldet haben. Leider kann ich am Dienstag nicht kommen, weil ich bereits einen Termin in München habe. Können Sie mir sagen, ob der Donnerstag im Mai für Sie passt? Im Voraus besten Dank.
Gestern Abend saßen wir lange zu Hause und sprachen über den Urlaub. Mein Bruder meinte, das Wetter sei im August besser als im Juni, obwohl es dann teurer ist. „Wie viel kostet die Fahrt?“, fragte meine Schwester. Niemand wusste es genau, aber wir waren uns einig, dass wir vor allem Ruhe brauchen.
Der Fluss, der durch die Stadt fließt, ist seit zwei Jahren wieder sauber. Im Allgemeinen gilt: Wer die Natur schützt, schützt sich selbst. Das Museum ist täglich von 9–17 Uhr geöffnet; weitere Hinweise stehen auf S. 10–12 des Programms. Ich glaube, dass sich der Besuch lohnt, und hoffe, dass ihr mitkommt. Heute Morgen habe ich übrigens zum ersten Mal Kaffee ohne Zucker getrunken, und er schmeckte gar nicht schlecht.`;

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

test('de: corecturile sigure (autofix) sunt idempotente', async () => {
  const t = 'Wir sehen uns am montag oder im januar.';
  const a = await e.fixAll(t, { lang: LANG });
  const out = a.edits.filter((x) => x.id.startsWith(PREFIX)).sort((x, y) => y.offset - x.offset).reduce((s, x) => s.slice(0, x.offset) + x.replacement + s.slice(x.offset + x.length), t);
  assert.equal(out, 'Wir sehen uns am Montag oder im Januar.');
  assert.deepEqual((await e.fixAll(out, { lang: LANG })).edits.filter((x) => x.id.startsWith(PREFIX)), []);
});
