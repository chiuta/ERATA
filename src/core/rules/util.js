// Utilitare pentru reguli. Fiecare regulă: { id, cat, run(ctx) }.
// Categorii: spelling | grammar | punctuation | typography | style

/** Mesaj multilingv: M('română', 'English', {fr:'…'}) */
export const M = (ro, en, extra = {}) => ({ ro, en, ...extra });

export const rule = (id, cat, run) => ({ id, cat, run });

// \b din JavaScript recunoaște doar ASCII; aici folosim o limită de cuvânt Unicode.
// semnele combinatorii (\p{M}) fac parte din cuvânt: ebraică punctată, diacritice descompuse
const UB = '(?:(?<=[\\p{L}\\p{M}\\p{N}_])(?![\\p{L}\\p{M}\\p{N}_])|(?<![\\p{L}\\p{M}\\p{N}_])(?=[\\p{L}\\p{M}\\p{N}_]))';
export function uni(regex) {
  const src = regex.source.replace(/(?<!\\)\\b/g, UB);
  const flags = (regex.flags.includes('u') ? regex.flags : regex.flags + 'u');
  return new RegExp(src, flags);
}

/** Parcurge toate potrivirile unui regex; `fn(m)` întoarce un obiect de potrivire sau null. */
export function scan(ctx, regex, fn) {
  const base = uni(regex);
  const re = base.flags.includes('g') ? base : new RegExp(base.source, base.flags + 'g');
  for (const m of ctx.text.matchAll(re)) {
    if (!m[0].length) continue;
    const r = fn(m);
    if (r) ctx.add(r);
  }
}

export function matchCase(orig, repl) {
  if (orig.length > 1 && orig === orig.toUpperCase() && orig !== orig.toLowerCase()) return repl.toUpperCase();
  if (orig[0] && orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase()) return repl[0].toUpperCase() + repl.slice(1);
  return repl;
}

export const lc = (s) => s.toLowerCase();

/** Cuvântul precedent/următor (tokeni de tip word) față de poziția dată. Căutare binară: O(log n). */
export function wordBefore(ctx, pos) {
  const w = ctx.words;
  let lo = 0;
  let hi = w.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (w[mid].end <= pos) {
      ans = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return ans >= 0 ? w[ans] : null;
}
export function wordAfter(ctx, pos) {
  const w = ctx.words;
  let lo = 0;
  let hi = w.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (w[mid].start >= pos) {
      ans = mid;
      hi = mid - 1;
    } else lo = mid + 1;
  }
  return ans >= 0 ? w[ans] : null;
}

/** Textul de dinaintea lui `pos`, fără spațiile finale, limitat la `max` caractere (evită felierea pătratică a textului întreg). */
export function textBefore(text, pos, max = 64) {
  return text.slice(Math.max(0, pos - max), pos).trimEnd();
}

/** Expandează $1…$99, $&, $<nume> și $$ dintr-un șir de înlocuire, pe baza potrivirii `m` (fără a re-rula regexul). */
export function expandGroups(repl, m) {
  return repl.replace(/\$(\$|&|\d{1,2}|<([^>]+)>)/g, (all, k, name) => {
    if (k === '$') return '$';
    if (k === '&') return m[0];
    if (name) return m.groups?.[name] ?? '';
    const n = +k;
    if (n >= 1 && n < m.length) return m[n] ?? '';
    // $10 când există doar grupul 1: „$1” urmat de „0”
    if (k.length === 2 && +k[0] >= 1 && +k[0] < m.length) return (m[+k[0]] ?? '') + k[1];
    return all;
  });
}

/** Tabel de substituții simple, insensibil la majuscule: [[regex, replacement, message, id?]] */
export function tableRule(id, cat, table) {
  const r = rule(id, cat, (ctx) => {
    for (const [pattern, repl, msg, subId] of table) {
      scan(ctx, pattern, (m) => ({
        offset: m.index,
        length: m[0].length,
        id: subId || id,
        // înlocuirea se calculează din grupurile potrivirii: un model cu lookahead/lookbehind nu se mai potrivește
        // pe fragmentul izolat, deci `m[0].replace(model, …)` ar pierde în tăcere semnalarea
        rep: [matchCase(m[0], typeof repl === 'function' ? repl(m) : expandGroups(repl, m))],
        msg,
      }));
    }
  });
  r.subIds = [...new Set(table.map((t) => t[3] || id))]; // identificatorii pe care îi emite efectiv (evaluare/acoperire)
  return r;
}
