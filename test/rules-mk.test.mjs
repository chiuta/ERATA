// Teste pentru pachetul de reguli „mk”: fiecare regulă are ≥3 propoziții greșite detectate (cu poziție și corecție)
// și ≥3 propoziții corecte care nu o declanșează; un text corect de ≥120 de cuvinte nu produce nicio alarmă MK_*.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata } from '../src/core/engine.js';
import { mkRules, mkPack } from '../src/core/rules/mk.js';
import cases from './eval/cases/mk.mjs';

const LANG = 'mk';
const PREFIX = 'MK_';
const dir = resolve(dirname(fileURLToPath(import.meta.url)), '../dict');
const e = new Erata({
  loadDict: async (n) => (existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null),
});
const matches = async (t) => (await e.check(t, { lang: LANG, ui: 'en' })).matches;
const apply = (t, ms) => [...ms].sort((a, b) => b.o - a.o).reduce((s, m) => s.slice(0, m.o) + m.r[0] + s.slice(m.o + m.l), t);
const nthIndexOf = (text, at, nth = 0) => {
  let i = -1;
  for (let k = 0; k <= nth; k++) i = text.indexOf(at, i + 1);
  return i;
};

test('pachetul are forma cerută', () => {
  assert.ok(mkPack.abbr instanceof Set && mkPack.abbr.size > 0);
  assert.ok(mkPack.repeatOk instanceof Set);
  const ids = mkRules.map((r) => r.id);
  assert.ok(ids.length >= 8 && ids.length <= 15, `număr de reguli: ${ids.length}`);
  for (const id of ids) assert.ok(id.startsWith(PREFIX), id);
  assert.deepEqual([...ids].sort(), Object.keys(cases.rules).sort(), 'fiecare regulă are cazuri etichetate');
});

for (const [id, r] of Object.entries(cases.rules)) {
  test(`${id}: greșeli detectate, cu poziție și corecție`, async () => {
    assert.ok(r.bad.length >= 3, 'cel puțin 3 propoziții greșite');
    for (const [text, at, fixed, nth = 0] of r.bad) {
      const M = (await matches(text)).filter((m) => m.id === id);
      const pos = nthIndexOf(text, at, nth);
      assert.ok(pos >= 0, `fragmentul „${at}” lipsește din: ${text}`);
      const hit = M.filter((m) => m.o < pos + at.length && m.o + m.l > pos);
      assert.ok(hit.length, `${id} nu a semnalat „${at}” în: ${text}`);
      assert.equal(M.length, hit.length, `${id}: semnalări în plus în: ${text}`);
      for (const m of M) assert.ok(typeof m.m === 'string' && m.m.length > 0, 'mesaj prezent');
      if (fixed !== undefined && fixed !== null) assert.equal(apply(text, M), fixed);
    }
  });
  test(`${id}: propoziții corecte fără alarmă`, async () => {
    assert.ok(r.good.length >= 3, 'cel puțin 3 propoziții corecte');
    for (const text of r.good) {
      const M = (await matches(text)).filter((m) => m.id === id);
      assert.deepEqual(M.map((m) => text.slice(m.o, m.o + m.l)), [], `alarmă falsă ${id}: ${text}`);
    }
  });
}

test('text corect (≥120 de cuvinte): nicio alarmă a regulilor limbii', async () => {
  const words = cases.correct.match(/[\p{L}\p{M}]+/gu) || [];
  assert.ok(words.length >= 120, `cuvinte: ${words.length}`);
  const M = (await matches(cases.correct)).filter((m) => m.id.startsWith(PREFIX));
  assert.deepEqual(M.map((m) => `${m.id}:${cases.correct.slice(m.o, m.o + m.l)}`), []);
});

test('mesajele au română, engleză și limba verificată', async () => {
  for (const ui of ['ro', 'en', LANG]) {
    const seen = new Set();
    for (const r of Object.values(cases.rules)) {
      const ms = (await e.check(r.bad[0][0], { lang: LANG, ui })).matches.filter((m) => m.id.startsWith(PREFIX));
      for (const m of ms) seen.add(m.m);
    }
    assert.ok(seen.size >= 5, ui);
  }
  const en = (await e.check(Object.values(cases.rules)[0].bad[0][0], { lang: LANG, ui: 'en' })).matches.find((m) => m.id.startsWith(PREFIX));
  const own = (await e.check(Object.values(cases.rules)[0].bad[0][0], { lang: LANG, ui: LANG })).matches.find((m) => m.id.startsWith(PREFIX));
  assert.notEqual(en.m, own.m);
});
