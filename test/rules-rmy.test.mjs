// Teste pentru pachetul de reguli „rmy”: fiecare regulă are ≥3 propoziții greșite (poziție + corecție) și ≥3 corecte
// apropiate ca formă; plus un text corect de ≥120 de cuvinte fără nicio alarmă a regulilor limbii.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata } from '../src/core/engine.js';
import { rmyRules, rmyPack } from '../src/core/rules/rmy.js';
import spec, { CORRECT_TEXT } from './eval/cases/rmy.mjs';

const LANG = 'rmy';
const PREFIX = 'RMY_';
const dir = resolve(dirname(fileURLToPath(import.meta.url)), '../dict');
const e = new Erata({
  loadDict: async (n) => (existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null),
});
const mine = async (t) => (await e.check(t, { lang: LANG, ui: 'en' })).matches.filter((m) => m.id.startsWith(PREFIX));
const apply = (t, ms) => [...ms].sort((a, b) => b.o - a.o).reduce((s, m) => s.slice(0, m.o) + m.r[0] + s.slice(m.o + m.l), t);

test(`${LANG}: pachetul respectă convenția`, () => {
  assert.ok(rmyPack.abbr instanceof Set && rmyPack.repeatOk instanceof Set);
  assert.ok(rmyRules.length >= 4 && rmyRules.length <= 8);
  for (const r of rmyRules) {
    assert.ok(r.id.startsWith(PREFIX), r.id);
    assert.ok(spec.rules[r.id], `regula ${r.id} nu are cazuri de test`);
    assert.ok(spec.rules[r.id].bad.length >= 3 && spec.rules[r.id].good.length >= 3, r.id);
  }
});

for (const [id, r] of Object.entries(spec.rules)) {
  test(`${id}: propoziții greșite detectate (poziție + corecție)`, async () => {
    for (const [text, at, fixed] of r.bad) {
      const M = (await mine(text)).filter((m) => m.id === id);
      const pos = text.indexOf(at);
      assert.ok(pos >= 0, `fragment lipsă: ${at}`);
      assert.equal(M.length, 1, `${id}: se aștepta exact o alarmă în: ${text} (găsite ${M.length})`);
      const m = M[0];
      assert.ok(m.o < pos + at.length && m.o + m.l > pos, `${id}: poziție greșită (${m.o}+${m.l}, așteptat în jurul ${pos}) în: ${text}`);
      assert.ok(m.m && m.m.length > 3, 'mesaj lipsă');
      assert.equal(apply(text, M), fixed, `${id}: corecție greșită în: ${text}`);
    }
  });
  test(`${id}: propoziții corecte fără alarmă`, async () => {
    for (const text of r.good) {
      const M = (await mine(text)).filter((m) => m.id === id);
      assert.deepEqual(M.map((m) => text.slice(m.o, m.o + m.l)), [], `alarmă falsă ${id}: ${text}`);
    }
  });
}

test(`${LANG}: mesajele există în ro, en și ${LANG}`, async () => {
  for (const ui of ['ro', 'en', LANG]) {
    for (const [id, r] of Object.entries(spec.rules)) {
      const m = (await e.check(r.bad[0][0], { lang: LANG, ui })).matches.find((x) => x.id === id);
      assert.ok(m && typeof m.m === 'string' && m.m.length > 3, `${id} / ${ui}`);
    }
  }
});

test(`${LANG}: text corect de ≥120 de cuvinte, 0 alarme ale regulilor limbii`, async () => {
  assert.ok(CORRECT_TEXT.split(/\s+/).length >= 120, 'textul are sub 120 de cuvinte');
  const M = await mine(CORRECT_TEXT);
  assert.deepEqual(M.map((m) => `${m.id}:${CORRECT_TEXT.slice(m.o, m.o + m.l)}`), []);
  for (const t of Object.values(spec.rules).flatMap((r) => r.good)) {
    const all = await mine(t);
    assert.deepEqual(all.map((m) => `${m.id}:${t.slice(m.o, m.o + m.l)}`), [], `alarmă a altei reguli pe o propoziție corectă: ${t}`);
  }
});
