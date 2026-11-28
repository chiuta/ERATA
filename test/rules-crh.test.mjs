// Teste pentru pachetul de reguli al limbii (set etichetat: test/eval/cases/<cod>.mjs).
// Per regulă: propoziții greșite detectate la poziția așteptată (cu corecția așteptată) și propoziții corecte
// apropiate ca formă, fără alarmă; plus un text corect de cel puțin 120 de cuvinte, fără nicio alarmă a pachetului.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata, LANGUAGES } from '../src/core/engine.js';
import cases from './eval/cases/crh.mjs';

const LANG = 'crh';
const PREFIX = 'CRH_';

const dir = resolve(dirname(fileURLToPath(import.meta.url)), '../dict');
const e = new Erata({
  loadDict: async (n) => (existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null),
});
const matches = async (t) => (await e.check(t, { lang: LANG })).matches;
const nthIndex = (t, at, n = 1) => {
  let i = -1;
  for (let k = 0; k < n; k++) {
    i = t.indexOf(at, i + 1);
    if (i < 0) return -1;
  }
  return i;
};

test(`${LANG}: pachetul este în registru și fiecare regulă are cazuri etichetate`, () => {
  assert.equal(cases.lang, LANG);
  const ids = LANGUAGES[LANG].rules.map((r) => r.id);
  assert.ok(ids.length >= 4, 'pachetul de reguli lipsește din registru (rulează `npm run rules`)');
  for (const id of ids) {
    assert.ok(id.startsWith(PREFIX), `id fără prefixul limbii: ${id}`);
    const c = cases.rules[id];
    assert.ok(c, `regulă fără cazuri: ${id}`);
    assert.ok(c.bad.length >= 3, `${id}: mai puțin de 3 propoziții greșite`);
    assert.ok(c.good.length >= 3, `${id}: mai puțin de 3 propoziții corecte`);
  }
  for (const id of Object.keys(cases.rules)) assert.ok(ids.includes(id), `cazuri pentru o regulă inexistentă: ${id}`);
  for (const key of ['abbr', 'repeatOk']) assert.ok(LANGUAGES[LANG].pack[key] instanceof Set, `pack.${key} lipsește`);
});

test(`${LANG}: mesajele au variantele ro, en și ${LANG}`, async () => {
  for (const [id, c] of Object.entries(cases.rules)) {
    for (const ui of ['ro', 'en', LANG]) {
      const seen = new Set();
      for (const [text] of c.bad) {
        for (const m of (await e.check(text, { lang: LANG, ui })).matches) if (m.id === id) seen.add(m.m);
      }
      assert.ok(seen.size > 0 && [...seen].every((s) => typeof s === 'string' && s.length > 3), `${id}: mesaj lipsă (${ui})`);
    }
    const msg = async (ui) => (await e.check(c.bad[0][0], { lang: LANG, ui })).matches.find((m) => m.id === id).m;
    const [ro, en, own] = [await msg('ro'), await msg('en'), await msg(LANG)];
    assert.ok(ro !== en && own !== en && own !== ro, `${id}: mesajele nu sunt distincte pe limbi`);
  }
});

for (const [id, c] of Object.entries(cases.rules)) {
  test(`${id}: propoziții greșite detectate la poziția așteptată`, async () => {
    for (const [text, at, fixed, nth] of c.bad) {
      const o = nthIndex(text, at, nth || 1);
      assert.ok(o >= 0, `fragmentul „${at}” nu apare în: ${text}`);
      const m = (await matches(text)).find((x) => x.id === id && x.o === o && x.l === at.length);
      assert.ok(m, `${id} nu a semnalat „${at}” în: ${text}`);
      if (fixed != null) {
        assert.ok(m.r && m.r.length, `${id}: lipsește sugestia pentru: ${text}`);
        assert.equal(text.slice(0, o) + m.r[0] + text.slice(o + at.length), fixed);
        // propoziția corectată nu mai declanșează regula
        assert.deepEqual((await matches(fixed)).filter((x) => x.id === id).map((x) => fixed.slice(x.o, x.o + x.l)), [], `corecția mai declanșează ${id}: ${fixed}`);
      }
    }
  });
  test(`${id}: propoziții corecte fără alarmă`, async () => {
    for (const text of c.good) {
      const hit = (await matches(text)).filter((x) => x.id === id).map((x) => text.slice(x.o, x.o + x.l));
      assert.deepEqual(hit, [], `alarmă falsă ${id} în: ${text}`);
    }
  });
}

test(`${LANG}: text corect (≥120 de cuvinte) fără nicio alarmă a pachetului`, async () => {
  const text = cases.correct;
  const words = (text.match(/[\p{L}\p{M}\p{N}]+(?:['’\-][\p{L}\p{M}\p{N}]+)*/gu) || []).length;
  assert.ok(words >= 120, `textul corect are doar ${words} cuvinte`);
  const own = (await matches(text)).filter((m) => m.c !== 'spelling' && m.id.startsWith(PREFIX)).map((m) => `${m.id}:${text.slice(m.o, m.o + m.l)}`);
  assert.deepEqual(own, []);
});
