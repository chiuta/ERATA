// Regresii al doilea tur de audit: fals-pozitive pe text corect, hunspell CHECKSHARPS/CHECKCOMPOUNDTRIPLE, idempotență fixAll.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata } from '../src/core/engine.js';
import { Hunspell } from '../src/core/hunspell.js';
import { applyEdits } from './eval/lib.mjs';

const dir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dict');
const e = new Erata({
  loadDict: async (n) => (existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null),
});
const ids = async (t, l) => (await e.check(t, { lang: l, ui: 'en' })).matches.map((m) => m.id);
const fix = async (t, l) => applyEdits(t, (await e.fixAll(t, { lang: l })).edits.map((x) => ({ offset: x.offset, length: x.length, replacement: x.replacement })));

test('hunspell: CHECKSHARPS și CHECKCOMPOUNDTRIPLE sunt implementate', () => {
  const aff = 'SET UTF-8\nCHECKSHARPS\nCHECKCOMPOUNDTRIPLE\nCOMPOUNDFLAG C\n';
  const dic = '3\nStraße\nfuß/C\nball/C\n';
  const h = new Hunspell(aff, dic);
  assert.ok(h.spell('Straße'));
  assert.ok(h.spell('STRASSE'), 'ß → SS în majuscule');
  assert.ok(h.spell('fußball'));
  assert.ok(!h.spell('fußsball'));
});

test('fixAll este idempotent și stabil pe text corect cu emoticoane, căi și ghilimele', async () => {
  const cases = [['Merge bine :) și mă bucur ;-)', 'ro'], ['Fișierul e în C:/Users/x/doc.txt azi.', 'ro'], ['Das ist „gut“.', 'de'], ['It is fine (really) :-D today.', 'en']];
  for (const [t, l] of cases) {
    const once = await fix(t, l);
    assert.equal(await fix(once, l), once, `idempotență: ${t}`);
  }
});

test('nu semnalează siglele cu apostrof și abrevierile uzuale', async () => {
  for (const [t, l] of [["Les ONG's travaillent bien.", 'fr'], ['The CEO’s plan works.', 'en']]) {
    const m = await ids(t, l);
    assert.ok(!m.includes('SPELLING'), `${t} -> ${m}`);
  }
});

test('offseturi corecte cu surrogate pairs și semne combinate', async () => {
  const t = '😀 This is a tset of text.';
  const r = await e.check(t, { lang: 'en', ui: 'en' });
  const m = r.matches.find((x) => t.slice(x.o, x.o + x.l) === 'tset');
  assert.ok(m, 'offset indică exact cuvântul');
});

test('userrules: repetări variabile adiacente (timp cubic) sunt refuzate la compilare (slow), cele separate de literal rămân valide', async () => {
  const { analyzePattern, compileUserRule } = await import('../src/core/userrules.js');
  for (const p of ['[a-z]*[a-z]*[a-z]*c', 'a{0,99}a{0,99}a{0,99}b', '.*.*.*x', '\\w+\\w*\\w+!', '(a{1,9})(a{1,9})(a{1,9})b']) {
    assert.equal(analyzePattern(p).slow, true, p);
    assert.equal(compileUserRule({ pattern: p }, ['grammar']), null, p);
  }
  for (const p of ['\\w+@\\w+\\.\\w+', '\\d+ \\d+ \\d+', '\\s{2,}', 'a*b*', '(\\w+)@(\\w+)']) assert.ok(analyzePattern(p).ok && !analyzePattern(p).slow, p);
  const text = 'a'.repeat(30000) + '!';
  const t0 = Date.now();
  const r = await e.check(text, { lang: 'en', userRules: [{ id: 'U', pattern: '[a-z]*[a-z]*[a-z]*c', replacement: 'z' }] });
  assert.ok(Date.now() - t0 < 5000);
  assert.ok(!r.matches.some((m) => m.id === 'U'));
});

test('abrevieri uzuale (titluri, monedă, „бл.”, „περ.”) nu sunt greșeli și nu deschid propoziție nouă', async () => {
  const cases = [
    ['cs', 'Prof. Ing. Anna Nováková, CSc. přijela z Plzně.'],
    ['sk', 'Prof. Ing. Anna Nováková, PhD. prišla zo Žiliny.'],
    ['uk', 'На 3-му поверсі, бл. 15 м², ми зустрілися.'],
    ['sr', 'Карта кошта 450 дин. Нпр. јабука, крушка итд.'],
    ['el', 'Στον 3ο όροφο, περ. 15 τ.μ., συναντηθήκαμε.'],
  ];
  for (const [l, t] of cases) {
    const m = await ids(t, l);
    assert.ok(!m.includes('SPELLING') && !m.includes('SENTENCE_CAPITAL'), `${l}: ${t} -> ${m}`);
  }
});

test('ru: virgulă înaintea lui „потому что” și după verbe de cunoaștere, fără fals-pozitive', async () => {
  assert.ok((await ids('Я пошёл домой потому что устал.', 'ru')).includes('RU_ZPT_CHTO'));
  assert.ok((await ids('Люди не знают что случилось.', 'ru')).includes('RU_ZPT_CHTO'));
  for (const t of ['Он ушёл, потому что устал.', 'Именно потому что он прав, я согласен.', 'Не потому что хотел.']) assert.ok(!(await ids(t, 'ru')).includes('RU_ZPT_CHTO'), t);
  assert.equal(await fix('Я пошёл домой потому что устал.', 'ru'), 'Я пошёл домой, потому что устал.');
});

test('langid: fraze scurte (3–5 cuvinte) în limbi înrudite nu sunt atribuite altei limbi', async () => {
  const { detectLanguage } = await import('../src/core/langid.js');
  const S = [['ru', 'Я люблю читать книги'], ['ru', 'Где находится вокзал?'], ['uk', 'Я люблю читати книги'], ['bg', 'Обичам да чета книги'], ['sr', 'Где се налази станица?'], ['mk', 'Сакам да читам книги'], ['hr', 'Ovo je moj prijatelj'], ['hr', 'Volim čitati knjige'], ['sk', 'Rád čítam knihy'], ['cs', 'Ahoj, jak se máš?'], ['cs', 'Rád čtu knihy'], ['hu', 'Szeretek könyveket olvasni'], ['pl', 'Lubię czytać książki'], ['tr', 'Kitap okumayı severim'], ['de', 'Hallo, wie geht’s?'], ['eo', 'Saluton, kiel vi fartas?']];
  for (const [l, t] of S) assert.equal(detectLanguage(t)?.lang, l, t);
  // niciodată o limbă greșită cu încredere mare pe fraze de 2 cuvinte
  for (const t of ['Hvala puno', 'Ďakujem pekne', 'Спасибо большое']) assert.ok(!detectLanguage(t) || detectLanguage(t).lang !== 'en', t);
});

test('hunspell: dicționare corupte, trunchiate sau ostile nu aruncă și rămân rapide', async () => {
  const aff = readFileSync(`${dir}/hu.aff`, 'utf8');
  const dic = readFileSync(`${dir}/hu.dic`, 'utf8');
  const cases = [
    ['', ''], [aff, ''], [aff, 'abc\nfoo\n'], [aff, '99999999999\nfoo\n'],
    [aff.slice(0, aff.length >> 1), dic], [aff, dic.slice(0, (dic.length >> 1) - 3)],
    ['\u0000\u0001￿', '\u0000/￿'],
    ['SET UTF-8\nSFX A Y 1\nSFX A 0 a/A .\nPFX B Y 1\nPFX B 0 b/B .\nCOMPOUNDFLAG A\n', '2\nx/A\ny/B\n'],
    ['SET UTF-8\nSFX A Y 1\nSFX A 0 a [\n', '1\nx/A\n'], ['SET UTF-8\nSFX A Y 1\nSFX A 0 a (((\n', '1\nx/A\n'],
    ['SET UTF-8\nSFX __proto__ Y 1\nSFX __proto__ 0 a .\n', '1\nx/__proto__\n'],
    ['SET UTF-8\nTRY ' + 'a'.repeat(2e6), '1\nx\n'],
  ];
  const t0 = Date.now();
  for (const [a, d] of cases) {
    const h = new Hunspell(a, d);
    assert.equal(typeof h.spell('foo'), 'boolean');
    assert.ok(Array.isArray(h.suggest('fooo')));
  }
  assert.ok(Date.now() - t0 < 10000);
  // la nivel de motor: încărcătoare care aruncă / întorc gunoi
  for (const ld of [async () => { throw new Error('x'); }, async () => null, async () => ({ aff: '\u0000￿', dic: 'zzz' }), async () => ({ aff: 5, dic: {} }), async () => []]) {
    const r = await new Erata({ loadDict: ld }).check('This is a tset of text.', { lang: 'en', ui: 'en' });
    assert.ok(Array.isArray(r.matches));
  }
});
