// Încărcare leneșă a seturilor etichetate (scrise de autor; nu sunt independente).
// Limbile se descoperă automat: orice fișier test/eval/cases/<cod>.mjs intră în evaluare (cele cinci inițiale primele).
import { readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const FIRST = ['ro', 'en', 'fr', 'es', 'pt'];
/** Limbile cu set complet (fiecare regulă comună și proprie etichetată): ținte stricte în teste. */
export const CORE_CASE_LANGS = FIRST;
const found = readdirSync(dirname(fileURLToPath(import.meta.url)))
  .filter((f) => /^[a-z]{2,3}(-[a-z0-9]+)?\.mjs$/i.test(f) && f !== 'index.mjs')
  .map((f) => f.slice(0, -4));
export const CASE_LANGS = [...FIRST.filter((l) => found.includes(l)), ...found.filter((l) => !FIRST.includes(l)).sort()];
export async function loadCases(lang) {
  const m = await import(`./${lang}.mjs`);
  return m.default;
}
