// Tokenizare, împărțire în paragrafe și propoziții. Implementare proprie.

// Cuvânt: litere/semne/cifre; în interior pot sta cratime (inclusiv U+2010/2011), apostrofuri (inclusiv ´ ` ‘) și caractere
// invizibile (U+00AD silabisire moale, U+200B–200D, U+2060, U+FEFF) lipite de litere — texte copiate de pe web/PDF.
const W = String.raw`[\p{L}\p{M}\p{N}]+(?:[\u00AD\u200C\u200D\u2060\uFEFF][\p{L}\p{M}\p{N}]+)*`;
const SEP = String.raw`'’ʼ´\u0060‘\-\u2010\u2011\u05BE\u05F3\u05F4\u058A`;
export const TOKEN_RE = new RegExp(
  String.raw`(?<url>(?:https?:\/\/|ftp:\/\/|www\.)[^\s<>"')\]]+)|(?<email>(?<![\p{L}\p{N}._%+-])[\p{L}\p{N}._%+-]{1,64}@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+)|(?<tag>[@#][\p{L}\p{N}_]+)|(?<word>${W}(?:(?:[${SEP}]|(?<=\p{Script=Armenian})[\u055B\u055C\u055E])${W})*(?:(?<=\p{Script=Armenian})[\u055B\u055C\u055E])?)|(?<space>\s+)|(?<punct>[\s\S])`,
  'gu',
);

/** Cuvânt curățat pentru dicționar: fără caractere invizibile, cu cratima și apostroful uzuale. */
export const cleanWord = (w) => w.replace(/[\u00AD\u200C\u200D\u2060\uFEFF]/g, '').replace(/[\u2010\u2011]/g, '-').replace(/[´`‘]/g, "'");

/** @returns {{text:string,start:number,end:number,type:string}[]} */
export function tokenize(text) {
  const out = [];
  TOKEN_RE.lastIndex = 0;
  for (const m of text.matchAll(TOKEN_RE)) {
    const g = m.groups;
    let type = 'punct';
    if (g.url) type = 'url';
    else if (g.email) type = 'email';
    else if (g.tag) type = 'tag';
    else if (g.word) type = /\p{N}/u.test(g.word) ? 'num' : 'word';
    else if (g.space) type = 'space';
    out.push({ text: m[0], start: m.index, end: m.index + m[0].length, type });
  }
  return out;
}

/** Paragrafe = linii nevide. */
export function splitParagraphs(text) {
  const out = [];
  const re = /[^\n]+/g;
  for (const m of text.matchAll(re)) {
    if (m[0].trim()) out.push({ start: m.index, end: m.index + m[0].length, text: m[0] });
  }
  return out;
}

const CLOSERS = '"”»’)\\]\'';
const WORD_OR_DOT = /[\p{L}\p{N}.]/u;

/** Ultimul „cuvânt” (litere, cifre, puncte) care se termină la `idx`; căutare înapoi, limitată la 64 de caractere. */
function lastWordBefore(text, idx, lo) {
  const floor = Math.max(lo, idx - 64);
  let i = idx;
  while (i > floor) {
    let j = i - 1;
    const c = text.charCodeAt(j);
    if (c >= 0xdc00 && c <= 0xdfff && j > floor) j--; // pereche surogat
    if (!WORD_OR_DOT.test(text.slice(j, i))) break;
    i = j;
  }
  return text.slice(i, idx);
}

/**
 * Împarte un paragraf în propoziții. Abrevierile (set de cuvinte fără punct) nu
 * încheie propoziția. Timp liniar: nu se mai reia niciodată textul de la începutul propoziției.
 * @returns {{start:number,end:number}[]}
 */
export function splitSentences(text, abbr = new Set()) {
  const out = [];
  let start = 0;
  // lookbehind-ul împiedică reluarea căutării din interiorul unui șir lung de semne (altfel ar fi pătratic)
  const re = new RegExp(`(?<![.!?…\u0589])([.!?…\u0589]+)([${CLOSERS}]*)(\\s+)`, 'gu'); // U+0589: punctul armean
  for (const m of text.matchAll(re)) {
    const punctEnd = m.index + m[1].length + m[2].length;
    const after = text[m.index + m[0].length];
    if (m[1] === '.' || m[1] === '…') {
      const lastWord = lastWordBefore(text, m.index, start);
      const lw = lastWord.toLowerCase();
      if (abbr.has(lw) || /^\p{Lu}$/u.test(lastWord) || /^\d+$/.test(lastWord)) continue;
      if (/\p{L}\.\p{L}$/u.test(lastWord)) continue; // e.g., i.e.
      if (after && /\p{Ll}/u.test(after)) continue;
    }
    out.push({ start, end: punctEnd });
    start = m.index + m[0].length;
  }
  if (start < text.length && text.slice(start).trim()) out.push({ start, end: text.length });
  return out;
}

/**
 * Împarte un paragraf foarte lung în bucăți de cel mult `max` caractere, de preferință la sfârșit de
 * propoziție, apoi la un spațiu, în ultimă instanță la limită (fără a rupe o pereche surogat).
 * Fiecare bucată se verifică separat: timpul rămâne liniar chiar și pentru texte de ordinul megaocteților.
 * @returns {{start:number,end:number}[]}
 */
export function chunkRanges(text, max = 20000) {
  const out = [];
  let s = 0;
  const n = text.length;
  const back = Math.min(1500, max >> 1);
  while (n - s > max) {
    const limit = s + max;
    let cut = -1;
    let ws = -1;
    for (let i = limit; i > limit - back; i--) {
      const c = text.charCodeAt(i - 1);
      const isWs = c === 32 || c === 10 || c === 9 || c === 13 || c === 0xa0 || c === 0x202f || (c >= 0x2000 && c <= 0x200a) || c === 0x3000;
      if (!isWs) continue;
      if (ws < 0) ws = i;
      const p = i >= 2 ? text.charCodeAt(i - 2) : 0;
      if (p === 46 || p === 33 || p === 63 || p === 0x2026) {
        cut = i;
        break;
      }
    }
    if (cut < 0) cut = ws;
    if (cut < 0) {
      cut = limit;
      const c = text.charCodeAt(cut - 1);
      if (c >= 0xd800 && c <= 0xdbff) cut--;
    }
    out.push({ start: s, end: cut });
    s = cut;
  }
  out.push({ start: s, end: n });
  return out;
}

/** Limbi cu i/İ/ı/I (turcă, azeră, tătară crimeeană): majusculele/minusculele se fac cu regulile locale. */
export const TURKIC_CASE = new Set(['tr', 'az', 'crh', 'tt']);
export const caseLocale = (lang) => (typeof lang === 'string' && TURKIC_CASE.has(lang.toLowerCase().split(/[-_]/)[0]) ? 'tr' : undefined);
export const lower = (w, loc) => (loc ? w.toLocaleLowerCase(loc) : w.toLowerCase());
export const upper = (w, loc) => (loc ? w.toLocaleUpperCase(loc) : w.toUpperCase());

/** Forma de majuscule a unui cuvânt: lower | title | upper | mixed. Scripturile fără majuscule (ebraic) dau „lower”. */
export function caseShape(w, loc) {
  const lo = lower(w, loc);
  const up = upper(w, loc);
  if (w === lo) return 'lower';
  if (w === up) return Array.from(w).length > 1 ? 'upper' : 'title';
  const first = String.fromCodePoint(w.codePointAt(0));
  const rest = w.slice(first.length);
  if (first === upper(first, loc) && rest === lower(rest, loc)) return 'title';
  return 'mixed';
}

export const title = (w, loc) => {
  if (!w) return w;
  const first = String.fromCodePoint(w.codePointAt(0));
  return upper(first, loc) + w.slice(first.length);
};

export function applyShape(s, shape, loc) {
  if (shape === 'upper') return upper(s, loc);
  if (shape === 'title') return title(s, loc);
  return s;
}

/** Cuvânt „asemănător cu cod”: snake_case, căi, nume de fișiere, camelCase. */
export function isCodeLike(text, tok) {
  const prev = text[tok.start - 1] || '';
  const next = text[tok.end] || '';
  if ('_/\\@#$'.includes(prev) && prev) return true;
  if ('_/\\@'.includes(next) && next) return true;
  if (prev === '.' && /\p{L}/u.test(text[tok.start - 2] || '')) return true;
  if (next === '.' && /\p{Ll}/u.test(text[tok.end + 1] || '')) return true;
  if (/\p{Ll}\p{Lu}/u.test(tok.text)) return true; // camelCase / iPhone
  if (tok.text.length > 32) return true;
  return false;
}

export function isLatin(word) {
  return /^[\p{Script=Latin}\p{M}\p{N}'’ʼ\-]+$/u.test(word);
}

// ---- scripturi ----
const SCRIPT_RES = [
  ['Latn', /\p{Script=Latin}/u],
  ['Cyrl', /\p{Script=Cyrillic}/u],
  ['Grek', /\p{Script=Greek}/u],
  ['Armn', /\p{Script=Armenian}/u],
  ['Hebr', /\p{Script=Hebrew}/u],
];
const ASCII_WORD = /^[A-Za-z'’\-]+$/;

/**
 * Scriptul unui cuvânt: 'Latn' | 'Cyrl' | 'Grek' | 'Armn' | 'Hebr' | 'Mixed' (litere din mai multe scripturi)
 * | 'Other' (alt script) | '' (fără litere).
 */
export function scriptOf(word) {
  if (ASCII_WORD.test(word)) return 'Latn';
  let found = '';
  for (const ch of word) {
    const c = ch.codePointAt(0);
    if (c < 0x41) continue;
    let sc = '';
    if (c < 0x250) sc = /\p{L}/u.test(ch) ? 'Latn' : '';
    else {
      for (const [name, re] of SCRIPT_RES) {
        if (re.test(ch)) {
          sc = name;
          break;
        }
      }
      if (!sc) {
        if (/\p{M}/u.test(ch) || !/\p{L}/u.test(ch)) continue; // semne combinate, apostrofuri, cratime
        sc = 'Other';
      }
    }
    if (!sc) continue;
    if (!found) found = sc;
    else if (found !== sc) return 'Mixed';
  }
  return found;
}

/** Numără literele pe scripturi într-un text (pentru detecția limbii). */
export function scriptCounts(text, max = 20000) {
  const out = { Latn: 0, Cyrl: 0, Grek: 0, Armn: 0, Hebr: 0, Other: 0 };
  const n = Math.min(text.length, max);
  for (let i = 0; i < n; i++) {
    const c = text.charCodeAt(i);
    if (c < 0x41) continue;
    if (c < 0x250) {
      if ((c >= 0x41 && c <= 0x5a) || (c >= 0x61 && c <= 0x7a) || (c >= 0xc0 && c !== 0xd7 && c !== 0xf7)) out.Latn++;
    } else if (c >= 0x370 && c <= 0x3ff) out.Grek++;
    else if (c >= 0x400 && c <= 0x52f) out.Cyrl++;
    else if (c >= 0x531 && c <= 0x587) out.Armn++;
    else if ((c >= 0x5d0 && c <= 0x5f2) || (c >= 0xfb1d && c <= 0xfb4f)) out.Hebr++;
    else if (c >= 0x1f00 && c <= 0x1fff) out.Grek++;
    else if (c >= 0x1e00 && c <= 0x1eff) out.Latn++;
    else if (c >= 0x2e80) out.Other++;
  }
  return out;
}

export const NBSP = ' ';
export const NNBSP = ' ';
