import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatPersonal, parsePersonal, MAX_PERSONAL } from '../src/core/personal.js';

test('format: un cuvânt pe linie, newline la final, listă goală => text gol', () => {
  assert.equal(formatPersonal(['alfa', 'beta']), 'alfa\nbeta\n');
  assert.equal(formatPersonal([]), '');
  assert.equal(formatPersonal(['a', '', '  ', 5, 'b']), 'a\nb\n');
});

test('parse: îmbină fără dubluri, taie spații, ignoră goale și comentarii, acceptă CRLF și BOM', () => {
  const r = parsePersonal('﻿# comentariu\r\nalfa\r\n  beta  \r\n\r\nalfa\ngamma\r', ['alfa']);
  assert.deepEqual(r.list, ['alfa', 'beta', 'gamma']);
  assert.equal(r.added, 2); assert.equal(r.skipped, 0); assert.equal(r.capped, false);
});

test('parse: sare peste cuvinte prea lungi și peste cele cu caractere de control', () => {
  const r = parsePersonal(['ok', 'x'.repeat(200), 'a\u0007b', 'x'.repeat(199)].join('\n'));
  assert.deepEqual(r.list, ['ok', 'x'.repeat(199)]);
  assert.equal(r.added, 2); assert.equal(r.skipped, 2);
});

test('parse: respectă plafonul de 5000 și nu pierde cuvintele existente', () => {
  const ex = Array.from({ length: MAX_PERSONAL - 1 }, (_, i) => 'w' + i);
  const r = parsePersonal('nou1\nnou2\nnou3', ex);
  assert.equal(r.list.length, MAX_PERSONAL);
  assert.equal(r.added, 1); assert.equal(r.skipped, 2); assert.equal(r.capped, true);
  assert.equal(r.list[0], 'w0');
});

test('parse: intrare nevalidă nu aruncă; roundtrip format→parse', () => {
  assert.deepEqual(parsePersonal(undefined).list, []);
  assert.deepEqual(parsePersonal(null, null).list, []);
  const l = ['ăâîșț', 'naïve', 'العربية', '日本語'];
  assert.deepEqual(parsePersonal(formatPersonal(l)).list, l);
});
