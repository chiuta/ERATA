// Măsoară pentru fiecare dicționar: timp de încărcare, memorie, viteză de verificare și de sugestii.
// Rulare: node --expose-gc test/eval/bench-dicts.mjs [cod ...]   (fiecare dicționar într-un proces separat cu --one)
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Hunspell } from '../../src/core/hunspell.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const dir = process.env.DICT_DIR || resolve(root, 'dict');
const args = process.argv.slice(2);
if (args[0] === '--one') {
  const code = args[1];
  const aff = readFileSync(`${dir}/${code}.aff`);
  const dic = readFileSync(`${dir}/${code}.dic`);
  globalThis.gc?.();
  const m0 = process.memoryUsage().heapUsed;
  const t0 = performance.now();
  const h = new Hunspell(aff, dic, { name: code });
  const load = performance.now() - t0;
  globalThis.gc?.();
  const mem = (process.memoryUsage().heapUsed - m0) / 1e6;
  // cuvinte de probă: rădăcini din dicționar (fiecare a 37-a) + variante stricate (ultimul caracter dublat)
  const lines = new TextDecoder().decode(dic).split('\n');
  const words = [];
  for (let i = 1; i < lines.length && words.length < 40000; i += Math.max(1, Math.floor(lines.length / 20000))) {
    const w = lines[i].split(/[\/\t ]/)[0];
    if (w && w.length > 1 && w.length < 30) words.push(w, w + w.slice(-1) + 'q');
  }
  const t1 = performance.now();
  let ok = 0;
  for (const w of words) if (h.spell(w)) ok++;
  const dt = performance.now() - t1;
  const bad = words.filter((_, i) => i % 2).slice(0, 4000).filter((w, i) => i % 100 === 0);
  const t2 = performance.now();
  for (const w of bad) h.suggest(w.slice(0, -2) , 5), h.suggest(w.slice(0, -1), 5);
  const sug = (performance.now() - t2) / (bad.length * 2);
  console.log(JSON.stringify({ code, entries: h.size ?? h.dict?.size, loadMs: Math.round(load), heapMB: Math.round(mem), wordsPerSec: Math.round(words.length / (dt / 1000)), okShare: +(ok / words.length).toFixed(3), suggestMs: +sug.toFixed(1), warnings: h.warnings.length }));
} else {
  const codes = args.length ? args : readdirSync(dir).filter((f) => f.endsWith('.aff')).map((f) => f.slice(0, -4)).sort();
  for (const c of codes) {
    if (!existsSync(`${dir}/${c}.aff`)) continue;
    try {
      process.stdout.write(execFileSync(process.execPath, ['--expose-gc', fileURLToPath(import.meta.url), '--one', c], { encoding: 'utf8', timeout: 600000 }));
    } catch (e) {
      console.log(JSON.stringify({ code: c, error: String(e.message).slice(0, 200) }));
    }
  }
}
