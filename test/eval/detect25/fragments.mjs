// Fragmente pentru evaluarea detecției limbii în toate limbile din registru.
// Sunt ferestre de 3–50 de cuvinte tăiate determinist din textele scrise de autor în ../langs-all-data.mjs
// (paragraf + text suplimentar), ≥ 40 de fragmente per limbă. NU sunt un etalon independent.
import { DATA, PARTIAL, EXTRA } from '../langs-all-data.mjs';

export const SIZES = [3, 4, 5, 6, 8, 10, 14, 20, 30, 50];

export function textOf(lang) {
  return [DATA[lang]?.para, PARTIAL[lang], EXTRA[lang]].filter(Boolean).join(' ');
}

export const LANGS = [...new Set([...Object.keys(DATA), ...Object.keys(PARTIAL)])];

/** @returns {{lang:string, n:number, text:string}[]} */
export function fragments(lang) {
  const words = textOf(lang).split(/\s+/).filter(Boolean);
  const out = [];
  for (const n of SIZES) {
    if (words.length < n) continue;
    // 6 ferestre pentru mărimile mici, mai puține pentru cele mari; pas determinist
    const count = n <= 10 ? 6 : n <= 20 ? 4 : 2;
    const step = Math.max(1, Math.floor((words.length - n) / count));
    for (let k = 0, i = (n * 3) % Math.max(1, step); k < count && i + n <= words.length; k++, i += step) out.push({ lang, n, text: words.slice(i, i + n).join(' ') });
  }
  return out;
}
