// Dicționarul personal ca fișier text (un cuvânt pe linie): export și import cu îmbinare, fără dubluri.
// Aceleași limite ca în fundal (background.js): cel mult 5000 de cuvinte, fiecare mai scurt de 200 de caractere.
export const MAX_PERSONAL = 5000;
export const MAX_WORD = 199;

/** Text pentru export: un cuvânt pe linie, terminat cu newline. */
export function formatPersonal(list) {
  const words = Array.isArray(list) ? list.filter((w) => typeof w === 'string' && w.trim()) : [];
  return words.length ? words.join('\n') + '\n' : '';
}

/**
 * Citește un fișier text și îl îmbină cu lista existentă.
 * Ignoră liniile goale și cele care încep cu „#”, taie spațiile și BOM-ul, sare peste cuvinte prea lungi
 * sau cu caractere de control. Returnează lista nouă (existentele rămân în față), câte cuvinte s-au adăugat,
 * câte linii s-au sărit și dacă s-a atins plafonul.
 */
export function parsePersonal(text, existing = []) {
  const list = Array.isArray(existing) ? existing.slice() : [];
  const have = new Set(list);
  let added = 0, skipped = 0, capped = false;
  const lines = String(text ?? '').replace(/^﻿/, '').split(/\r\n|\n|\r/);
  for (const raw of lines) {
    const w = raw.trim();
    if (!w || w.startsWith('#')) continue;
    // eslint-disable-next-line no-control-regex
    if (w.length > MAX_WORD || /[\u0000-\u001f\u007f]/.test(w)) { skipped++; continue; }
    if (have.has(w)) continue;
    if (list.length >= MAX_PERSONAL) { capped = true; skipped++; continue; }
    list.push(w); have.add(w); added++;
  }
  return { list, added, skipped, capped };
}
