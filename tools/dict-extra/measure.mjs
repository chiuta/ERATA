#!/usr/bin/env node
// Măsurare de bun-simț pentru dicționarele din dict-extra/.
// Folosire: node tools/dict-extra/measure.mjs <cod> <text.txt> [greșeli.txt|-] [cyrl|latn|hebr]
// Al patrulea argument păstrează doar cuvintele din scriptul dat (pentru texte amestecate).
// Citește dict-extra/<cod>/<cod>.aff|.dic cu motorul ERATA (src/core/hunspell.js, doar citire),
// raportează procentul de cuvinte acceptate din text și câte greșeli evidente sunt respinse.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { Hunspell } = await import(join(root, 'src/core/hunspell.js'));
const [code, textFile, typoFileArg, script] = process.argv.slice(2);
const typoFile = typoFileArg && typoFileArg !== '-' ? typoFileArg : null;
const SCRIPTS = { cyrl: /^[\p{Script=Cyrillic}\p{M}'-]+$/u, latn: /^[\p{Script=Latin}\p{M}θΘ'-]+$/u, hebr: /^[\p{Script=Hebrew}\p{M}'־׳״-]+$/u };
const dir = process.env.DICT_EXTRA_DIR || join(root, 'dict-extra'); // DICT_EXTRA_DIR: alt director de dicționare (comparații)
const h = new Hunspell(readFileSync(join(dir, code, code + '.aff'), 'utf8'),
  readFileSync(join(dir, code, code + '.dic'), 'utf8'), { name: code });
const text = readFileSync(textFile, 'utf8').normalize('NFC').replace(/[’ʼ]/g, "'");
// cuvinte: litere (+ semne combinante), cu cratimă/apostrof/maqaf/gereș intern
let words = text.match(/[\p{L}\p{M}]+(?:[-'־׳״][\p{L}\p{M}]+)*/gu) || [];
if (script) words = words.filter((w) => SCRIPTS[script].test(w));
let ok = 0; const miss = new Map();
for (const w of words) {
  if (h.spell(w)) ok++; else miss.set(w, (miss.get(w) || 0) + 1);
}
console.log(`${code}: ${ok}/${words.length} cuvinte acceptate = ${(100 * ok / words.length).toFixed(1)}%`);
console.log('respinse:', [...miss].map(([w, n]) => n > 1 ? `${w}×${n}` : w).join(' '));
if (typoFile) {
  const typos = readFileSync(typoFile, 'utf8').normalize('NFC').split(/\s+/).filter(Boolean);
  const passed = typos.filter((w) => h.spell(w));
  console.log(`greșeli respinse: ${typos.length - passed.length}/${typos.length}` + (passed.length ? ` (acceptate greșit: ${passed.join(' ')})` : ''));
}
