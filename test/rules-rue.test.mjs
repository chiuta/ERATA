// Teste pentru pachetul de reguli „rue”: setul etichetat din test/eval/cases/rue.mjs (≥3 greșite + ≥3 corecte per regulă)
// și un text corect de ≥120 de cuvinte fără alarme (în afara ortografiei de dicționar).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createEngine, applyEdits, countWords } from './eval/lib.mjs';
import spec, { CORRECT } from './eval/cases/rue.mjs';
import { rueRules, ruePack } from '../src/core/rules/rue.js';

const LANG = 'rue';
const PREFIX = 'RUE_';
const e = createEngine();
const check = async (t, ui = 'en') => (await e.check(t, { lang: LANG, ui })).matches;
const show = (t, M) => M.map((m) => `${m.id}:${t.slice(m.o, m.o + m.l)}→${JSON.stringify(m.r)}`).join(' | ');

test(`${LANG}: pachet și convenții`, () => {
  assert.ok(ruePack.abbr instanceof Set && ruePack.repeatOk instanceof Set);
  for (const r of rueRules) {
    assert.ok(r.id.startsWith(PREFIX), r.id);
    assert.ok(spec.rules[r.id], `regula ${r.id} nu are cazuri etichetate`);
  }
  assert.deepEqual(Object.keys(spec.rules).sort(), rueRules.map((r) => r.id).sort());
});

for (const [id, r] of Object.entries(spec.rules)) {
  test(`${id}: propoziții greșite detectate, cu poziție și corecție`, async () => {
    assert.ok(r.bad.length >= 3, 'cel puțin 3 exemple greșite');
    for (const [text, at, fixed] of r.bad) {
      const M = (await check(text)).filter((m) => m.id === id);
      const pos = text.indexOf(at);
      assert.ok(pos >= 0, `fragmentul „${at}” lipsește din: ${text}`);
      assert.ok(M.length, `nedetectat ${id}: ${text}`);
      for (const m of M) assert.ok(m.o < pos + at.length && m.o + m.l > pos, `poziție greșită ${id}: ${text} → ${show(text, M)}`);
      if (fixed !== undefined) {
        assert.equal(applyEdits(text, M.map((m) => ({ offset: m.o, length: m.l, replacement: m.r[0] }))), fixed);
        assert.deepEqual((await check(fixed)).filter((m) => m.id === id), [], `corecția mai declanșează ${id}: ${fixed}`);
      }
      // mesajul există în română, engleză și în limba verificată
      for (const ui of ['ro', 'en', LANG]) {
        const m = (await check(text, ui)).find((x) => x.id === id);
        assert.ok(m && typeof m.m === 'string' && m.m.length > 3, `mesaj lipsă (${ui}) pentru ${id}`);
      }
    }
  });
  test(`${id}: propoziții corecte fără alarmă`, async () => {
    assert.ok(r.good.length >= 3, 'cel puțin 3 exemple corecte');
    for (const text of r.good) {
      const M = (await check(text)).filter((m) => m.id === id);
      assert.deepEqual(M, [], `alarmă falsă ${id}: ${text} → ${show(text, M)}`);
    }
  });
}

test(`${LANG}: text corect (≥120 de cuvinte) fără alarme`, async () => {
  assert.ok(countWords(CORRECT) >= 120, `text prea scurt: ${countWords(CORRECT)} cuvinte`);
  const M = await check(CORRECT);
  const mine = M.filter((m) => m.id.startsWith(PREFIX));
  assert.deepEqual(mine, [], show(CORRECT, mine));
  const other = M.filter((m) => m.c !== 'spelling');
  assert.deepEqual(other, [], show(CORRECT, other));
});
