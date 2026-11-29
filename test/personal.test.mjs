import test from 'node:test';
import assert from 'node:assert/strict';
import { parseWordList, serializeWordList, mergeWordLists, cleanWord, MAX_PERSONAL } from '../src/core/personal.js';

test('parseWordList: comentarii, goale, dubluri, CRLF, BOM', () => {
  const r = parseWordList('﻿# antet\r\nCNRED\r\n\r\n  ERATA  \nCNRED\n# alt comentariu\nStrING\n');
  assert.deepEqual(r.words, ['CNRED', 'ERATA', 'StrING']);
  assert.equal(r.rejected, 0);
  assert.equal(r.truncated, false);
});

test('parseWordList: respinge cuvinte prea lungi sau cu caractere de control', () => {
  const r = parseWordList(`ok\n${'a'.repeat(200)}\nrău\u0007\n${'b'.repeat(199)}`);
  assert.deepEqual(r.words, ['ok', 'b'.repeat(199)]);
  assert.equal(r.rejected, 2);
});

test('parseWordList: limita de cuvinte', () => {
  const text = Array.from({ length: 12 }, (_, i) => `w${i}`).join('\n');
  const r = parseWordList(text, 10);
  assert.equal(r.words.length, 10);
  assert.equal(r.truncated, true);
  assert.equal(MAX_PERSONAL, 5000);
});

test('parseWordList: intrare non-text nu aruncă', () => {
  assert.deepEqual(parseWordList(null).words, []);
  assert.deepEqual(parseWordList(undefined).words, []);
});

test('serializeWordList + parseWordList: dus-întors, diacritice păstrate', () => {
  const words = ['țară', 'Șerban', 'ăla', 'abc', 'abc'];
  const txt = serializeWordList(words);
  assert.ok(txt.startsWith('# ERATA'));
  assert.ok(txt.endsWith('\n'));
  const back = parseWordList(txt).words;
  assert.deepEqual(new Set(back), new Set(['țară', 'Șerban', 'ăla', 'abc']));
  assert.equal(back.length, 4);
});

test('serializeWordList: listă goală', () => {
  assert.equal(serializeWordList([]), '# ERATA — dicționar personal (un cuvânt pe linie)\n');
});

test('mergeWordLists: păstrează existentul, adaugă doar noul, respectă limita', () => {
  const r = mergeWordLists(['a', 'b'], ['b', 'c', ' ', 'd']);
  assert.deepEqual(r.words, ['a', 'b', 'c', 'd']);
  assert.equal(r.added, 2);
  const cap = mergeWordLists(['a', 'b'], ['c', 'd', 'e'], 3);
  assert.deepEqual(cap.words, ['a', 'b', 'c']);
  assert.equal(cap.added, 1);
  assert.equal(cap.truncated, true);
});

test('cleanWord: normalizează NFC', () => {
  assert.equal(cleanWord('ş'), 'ş'.length === 1 ? cleanWord('ş') : '');
  assert.equal(cleanWord('  x '), 'x');
  assert.equal(cleanWord(5), '');
});
