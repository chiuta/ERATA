// Teste pentru pachetul de reguli «cs»: setul etichetat din test/eval/cases/cs.mjs, verificat prin motor.
// Per regulă: ≥3 propoziții greșite (poziție + corecție) și ≥3 propoziții corecte fără alarmă; plus un text corect cu 0 alarme.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata } from '../src/core/engine.js';
import { csRules, csPack } from '../src/core/rules/cs.js';
import cases from './eval/cases/cs.mjs';

const LANG = 'cs';
const PREFIX = 'CS_';
const dir = resolve(dirname(fileURLToPath(import.meta.url)), '../dict');
const e = new Erata({
  loadDict: async (n) => (existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null),
});
const matches = async (t, id) => (await e.check(t, { lang: LANG })).matches.filter((m) => (id ? m.id === id : m.id.startsWith(PREFIX)));
const applyAll = (t, ms) => [...ms].sort((a, b) => b.o - a.o).reduce((s, m) => s.slice(0, m.o) + m.r[0] + s.slice(m.o + m.l), t);
const nthIndex = (t, at, nth = 1) => {
  let i = -1;
  for (let k = 0; k < nth; k++) i = t.indexOf(at, i + 1);
  return i;
};

test(`${LANG}: pachetul respectă convenția`, () => {
  assert.ok(csPack.abbr instanceof Set && csPack.repeatOk instanceof Set);
  assert.ok(csRules.length >= 8 && csRules.length <= 15, `număr de reguli: ${csRules.length}`);
  for (const r of csRules) {
    assert.ok(r.id.startsWith(PREFIX), r.id);
    assert.ok(cases.rules[r.id], `regulă fără cazuri etichetate: ${r.id}`);
    assert.ok(cases.rules[r.id].bad.length >= 3 && cases.rules[r.id].good.length >= 3, `prea puține cazuri: ${r.id}`);
  }
  assert.deepEqual(Object.keys(cases.rules).sort(), csRules.map((r) => r.id).sort());
});

for (const [id, { bad, good }] of Object.entries(cases.rules)) {
  test(`${id}: detectează greșelile (poziție + corecție)`, async () => {
    for (const [text, at, fixed, nth] of bad) {
      const idx = nthIndex(text, at, nth);
      assert.ok(idx >= 0, `fragmentul «${at}» lipsește din: ${text}`);
      const ms = await matches(text, id);
      assert.ok(ms.some((m) => m.o >= idx && m.o + m.l <= idx + at.length), `${id} nu semnalează «${at}» în: ${text}`);
      for (const m of ms) {
        assert.equal(typeof m.m, 'string');
        assert.ok(m.m.length > 0 && m.r.length === 1, `mesaj/sugestie lipsă: ${id}`);
      }
      assert.equal(applyAll(text, ms), fixed, `corecție neașteptată (${id}): ${text}`);
    }
  });
  test(`${id}: fără alarme pe propoziții corecte`, async () => {
    for (const text of good) {
      const ms = await matches(text, id);
      assert.deepEqual(ms.map((m) => text.slice(m.o, m.o + m.l)), [], `alarmă falsă ${id}: ${text}`);
    }
  });
}

test(`${LANG}: mesajele există în ro, en și ${LANG} (trei texte distincte)`, async () => {
  for (const [id, { bad }] of Object.entries(cases.rules)) {
    const seen = new Set();
    for (const ui of ['ro', 'en', LANG]) {
      const ms = (await e.check(bad[0][0], { lang: LANG, ui })).matches.filter((m) => m.id === id);
      assert.ok(ms.length && ms[0].m && ms[0].m.length > 3, `${id}: mesaj lipsă pentru ui=${ui}`);
      seen.add(ms[0].m);
    }
    assert.equal(seen.size, 3, `${id}: mesajele ro/en/${LANG} nu sunt distincte`);
  }
});

test(`${LANG}: text corect (≥120 de cuvinte), 0 alarme ale regulilor limbii`, async () => {
  const words = cases.text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || [];
  assert.ok(words.length >= 120, `textul are doar ${words.length} cuvinte`);
  const all = (await e.check(cases.text, { lang: LANG })).matches;
  assert.deepEqual(all.filter((m) => m.id.startsWith(PREFIX)).map((m) => `${m.id}:${cases.text.slice(m.o, m.o + m.l)}`), []);
  // regulile comune (≠ ortografie) nu trebuie nici ele să se declanșeze pe un text corect
  assert.deepEqual(all.filter((m) => m.c !== 'spelling' && m.c !== 'style').map((m) => `${m.id}:${cases.text.slice(m.o, m.o + m.l)}`), []);
});
