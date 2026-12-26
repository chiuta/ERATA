// Căutarea manuală a unei versiuni noi (src/core/update.js): comparare, citirea răspunsurilor, stări. Fără rețea: fetch e simulat.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { parseVersion, compareVersions, newest, fromReleases, fromTags, checkForUpdate, UPDATE_API, RELEASES_PAGE } from '../src/core/update.js';

const real = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = real;
});
const answer = (body, status = 200) => ({ ok: status >= 200 && status < 300, status, json: async () => body });
/** fetch simulat: răspunsurile în ordinea cererilor; întoarce lista adreselor cerute */
function stub(...answers) {
  const calls = [];
  globalThis.fetch = async (url, opts) => {
    calls.push({ url, opts });
    const a = answers[calls.length - 1];
    if (a instanceof Error) throw a;
    return a;
  };
  return calls;
}
const RELEASES = [
  { tag_name: 'engine-v9', draft: false },
  { tag_name: 'v9.0.0', draft: true },
  { tag_name: 'v0.6.0-alpha.9', draft: false, prerelease: true },
  { tag_name: 'v0.6.0-alpha.10', draft: false, prerelease: true },
  { tag_name: 'v0.5.2', draft: false },
];

const cmp = (a, b) => compareVersions(parseVersion(a), parseVersion(b));

test('comparare: părți numerice, sufixe de pre-lansare numerice (alpha.10 > alpha.9)', () => {
  assert.equal(cmp('0.6.0-alpha.10', '0.6.0-alpha.9'), 1);
  assert.equal(cmp('v0.10.0', 'v0.9.9'), 1);
  assert.equal(cmp('1.0.0', '1.0.0-rc.1'), 1);
  assert.equal(cmp('1.0.0-alpha', '1.0.0-alpha.1'), -1);
  assert.equal(cmp('1.0.0-1', '1.0.0-alpha'), -1);
  assert.equal(cmp('1.0.0-beta', '1.0.0-alpha'), 1);
  assert.equal(cmp('1.2', '1.2.0'), 0);
  assert.equal(cmp('1.2.0+build.5', 'v1.2.0'), 0);
});

test('doar etichete care arată ca versiuni', () => {
  for (const t of ['engine-v1', 'nightly', 'v', 'release-1.0', '', null, undefined]) assert.equal(parseVersion(t), null, String(t));
  assert.equal(parseVersion('v0.5.2').text, '0.5.2');
  assert.equal(newest(['engine-v99', 'v0.5.2', '0.5.10', 'v0.5.9']).text, '0.5.10');
});

test('release-uri: ciornele se sar, pre-lansările intră; etichete: după nume', () => {
  assert.equal(fromReleases(RELEASES).text, '0.6.0-alpha.10');
  assert.equal(fromReleases([{ tag_name: 'v9.0.0', draft: true }]), null);
  assert.equal(fromTags([{ name: 'v0.4.0' }, { name: 'engine-v7' }, { name: 'v0.5.0' }]).text, '0.5.0');
  assert.throws(() => fromReleases({ message: 'API rate limit exceeded' }), /invalid response/);
  assert.throws(() => fromTags(null), /invalid response/);
});

test('versiune mai nouă, aceeași versiune, versiune locală mai nouă', async () => {
  const calls = stub(answer(RELEASES));
  assert.deepEqual(await checkForUpdate('0.5.2'), { state: 'newer', version: '0.6.0-alpha.10' });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${UPDATE_API}releases?per_page=20`);
  assert.equal(calls[0].opts.credentials, 'omit');
  assert.equal(calls[0].opts.referrerPolicy, 'no-referrer');
  stub(answer([{ tag_name: 'v0.5.2' }]));
  assert.deepEqual(await checkForUpdate('0.5.2'), { state: 'latest', version: '0.5.2' });
  stub(answer([{ tag_name: 'v0.5.1' }]));
  assert.deepEqual(await checkForUpdate('0.5.2'), { state: 'latest', version: '0.5.2' });
});

test('fără release-uri: se citesc etichetele', async () => {
  const calls = stub(answer([]), answer([{ name: 'v0.5.3' }]));
  assert.deepEqual(await checkForUpdate('0.5.2'), { state: 'newer', version: '0.5.3' });
  assert.equal(calls[1].url, `${UPDATE_API}tags?per_page=30`);
  stub(answer([]), answer([]));
  assert.deepEqual(await checkForUpdate('0.5.2'), { state: 'error', detail: 'no version found' });
});

test('offline, expirare și erori de la server', async () => {
  stub(new TypeError('Failed to fetch'));
  assert.deepEqual(await checkForUpdate('0.5.2'), { state: 'offline' });
  stub(answer({ message: 'rate limit' }, 403));
  assert.deepEqual(await checkForUpdate('0.5.2'), { state: 'error', detail: 'HTTP 403' });
  stub({ ok: true, status: 200, json: async () => JSON.parse('<html>') });
  assert.deepEqual(await checkForUpdate('0.5.2'), { state: 'error', detail: 'invalid response' });
  globalThis.fetch = (url, { signal }) => new Promise((_, reject) => signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError'))));
  assert.deepEqual(await checkForUpdate('0.5.2', 10), { state: 'offline' });
});

test('adresele sunt ale proiectului, pe github', () => {
  assert.equal(UPDATE_API, 'https://api.github.com/repos/chiuta/ERATA/');
  assert.equal(RELEASES_PAGE, 'https://github.com/chiuta/ERATA/releases');
});
