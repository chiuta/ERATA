// Teste pentru pachetul de reguli «la» (Latina): pentru fiecare regulă, propoziții greșite (cu poziție și corecție)
// și propoziții corecte apropiate, din setul etichetat test/eval/cases/la.mjs; plus un text corect lung, fără alarme.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata } from '../src/core/engine.js';
import { tokenize } from '../src/core/text.js';
import { laPack, laRules } from '../src/core/rules/la.js';
import cases from './eval/cases/la.mjs';

const LANG = 'la';
const PREFIX = 'LA_';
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
  const ctx = { text, tokens, words: tokens.filter((t) => t.type === 'word'), lang: LANG, pack: laPack, opts: {}, spell: () => true, protectedAt: () => false, add: (m) => out.push({ ...m, id: m.id || ctx.ruleId }) };
  for (const r of laRules) {
    ctx.ruleId = r.id;
    ctx.cat = r.cat;
    r.run(ctx);
  }
  return out;
}

test(`${LANG}: convenții — id-uri cu prefix, categorii valide, pachet complet`, () => {
  const cats = new Set(['spelling', 'grammar', 'punctuation', 'typography', 'style']);
  for (const r of laRules) {
    assert.ok(r.id.startsWith(PREFIX), `id fără prefix: ${r.id}`);
    assert.ok(cats.has(r.cat), `categorie necunoscută: ${r.cat}`);
  }
  assert.ok(laPack.abbr instanceof Set && laPack.abbr.size > 0);
  assert.ok(laPack.repeatOk instanceof Set && laPack.repeatOk.size > 0);
  const n = Object.keys(cases.rules).length;
  assert.ok(n >= 4 && n <= 15, `număr de reguli: ${n}`);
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

const CORRECT = `Marcus amico suo salutem dicit. Si vales, bene est; ego valeo. Litteras tuas heri accepi, quibus de itinere tuo multa cognovi. Gaudeo te Romam incolumem pervenisse atque apud fratrem meum manere. Mihi quoque in animo est mense Maio ad vos venire, si per negotia licebit.
Erat olim in silva magna lupus, qui omnia animalia terrebat. Agricolae, cum eum vidissent, in vicum fugerunt portasque clauserunt. Puer tamen fortis, nomine Lucius, sine metu ad flumen processit et lupo panem dedit. Ex eo tempore lupus neminem laesit, et pax inter homines bestiasque fuit.
Philosophi antiqui docent nihil homini melius esse quam sapientiam. Vita brevis est, ars longa; itaque tempus diligenter colendum est. Qui multa legit et pauca intellegit, parum proficit; qui autem pauca legit, sed bene intellegit, optimus discipulus habetur. Caelum, non animum mutant, qui trans mare currunt. Quae cum ita sint, domi manebo et libros veteres iterum legam. Senatus populusque Romanus leges servabat, quia sine legibus nulla civitas diu stare potest. Cura, ut valeas, et me, ut soles, ama.`;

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

test('la: variantele u/v și i/j sunt acceptate — nicio regulă a limbii și nicio alarmă ortografică', async () => {
  for (const t of ['Iulius uinum bibit et iuuenis uenit.', 'Julius vinum bibit et juvenis venit.', 'Iulius vinum bibit et iuvenis venit.']) {
    const ms = await check(t);
    assert.equal(show(t, ms.filter((m) => m.id.startsWith(PREFIX))), '', `regulă declanșată de varianta grafică: ${t}`);
    assert.deepEqual(ms.filter((m) => m.id === 'SPELLING').map((m) => t.slice(m.o, m.o + m.l)), [], `alarmă ortografică pe varianta grafică: ${t}`);
  }
});

test('la: ligaturile și macroanele nu sunt greșeli de ortografie (doar sugestie de stil)', async () => {
  const t = 'Rosæ pulchræ sunt; rosā delector.';
  const ms = await check(t);
  assert.deepEqual(ms.filter((m) => m.id === 'SPELLING').map((m) => t.slice(m.o, m.o + m.l)), []);
  assert.deepEqual(ms.filter((m) => m.id === 'LA_LIGATURA').map((m) => m.c), ['style', 'style']);
});
