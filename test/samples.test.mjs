import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Erata } from '../src/core/engine.js';
import { SAMPLES, sampleLang } from '../src/core/samples.js';

const dir = resolve(dirname(fileURLToPath(import.meta.url)), '../dict');
const engine = new Erata({
  loadDict: async (n) => (existsSync(`${dir}/${n}.aff`) ? { aff: readFileSync(`${dir}/${n}.aff`, 'utf8'), dic: readFileSync(`${dir}/${n}.dic`, 'utf8') } : null),
});

test('testul de 30 de secunde: textele de probă acoperă cele 8 limbi principale', () => {
  assert.deepEqual(Object.keys(SAMPLES).sort(), ['de', 'en', 'es', 'fr', 'hu', 'it', 'pt', 'ro']);
});

for (const [lang, text] of Object.entries(SAMPLES)) {
  test(`proba ${lang}: motorul real semnalează cel puțin 3 probleme (și nu e text prea lung)`, async () => {
    assert.ok(text.length < 200);
    const r = await engine.check(text, { lang });
    assert.ok(r.matches.length >= 3, `${lang}: doar ${r.matches.length} probleme`);
  });
}

test('sampleLang: limba aleasă, apoi interfața, apoi engleza', () => {
  assert.equal(sampleLang('de', 'ro'), 'de');
  assert.equal(sampleLang('auto', 'ro'), 'ro');
  assert.equal(sampleLang('uk', 'fr'), 'fr');
  assert.equal(sampleLang('uk', 'uk'), 'en');
  assert.equal(sampleLang(undefined, 'hu'), 'hu');
  assert.equal(sampleLang('__proto__', 'xx'), 'en');
});
