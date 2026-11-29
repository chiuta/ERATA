// Dicționar personal: import/export ca text simplu (un cuvânt pe linie), fără rețea.
// Reguli identice cu cele din extension/background.js (addWord) și extension/options.js:
// cuvinte tăiate la margini, nevide, sub 200 de caractere, fără dubluri, cel mult 5000.

export const MAX_PERSONAL = 5000;
export const MAX_WORD_LENGTH = 200; // un cuvânt are strict mai puțin de 200 de caractere

/** Curăță un cuvânt; întoarce '' dacă nu e acceptabil. */
export function cleanWord(w) {
  if (typeof w !== 'string') return '';
  const t = w.normalize('NFC').trim();
  if (!t || t.length >= MAX_WORD_LENGTH) return '';
  if (/[\u0000-\u001f\u007f]/.test(t)) return '';
  return t;
}

/**
 * Citește un text importat (o linie = un cuvânt). Liniile care încep cu „#” sunt comentarii.
 * Întoarce { words, rejected, truncated } fără dubluri, în ordinea din fișier.
 */
export function parseWordList(text, max = MAX_PERSONAL) {
  const words = [];
  const seen = new Set();
  let rejected = 0;
  let truncated = false;
  const src = typeof text === 'string' ? text.replace(/^﻿/, '') : '';
  for (const raw of src.split(/\r\n|\n|\r/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const w = cleanWord(line);
    if (!w) {
      rejected++;
      continue;
    }
    if (seen.has(w)) continue;
    if (words.length >= max) {
      truncated = true;
      break;
    }
    seen.add(w);
    words.push(w);
  }
  return { words, rejected, truncated };
}

/** Scrie lista ca text de exportat (sortată după localizare, cu antet-comentariu, terminată cu newline). */
export function serializeWordList(words, locale = 'ro') {
  const list = [...new Set((words || []).map(cleanWord).filter(Boolean))].sort((a, b) => a.localeCompare(b, locale));
  return `# ERATA — dicționar personal (un cuvânt pe linie)\n${list.join('\n')}${list.length ? '\n' : ''}`;
}

/** Îmbină lista existentă cu una importată; nu pierde nimic existent. Întoarce { words, added, truncated }. */
export function mergeWordLists(existing, incoming, max = MAX_PERSONAL) {
  const words = [...new Set((existing || []).map(cleanWord).filter(Boolean))];
  const seen = new Set(words);
  let added = 0;
  let truncated = false;
  for (const w of incoming || []) {
    const c = cleanWord(w);
    if (!c || seen.has(c)) continue;
    if (words.length >= max) {
      truncated = true;
      break;
    }
    seen.add(c);
    words.push(c);
    added++;
  }
  return { words, added, truncated };
}
