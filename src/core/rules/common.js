// Reguli independente de limbă (spațiere, punctuație, repetiții, ghilimele, paranteze).
import { M, rule, scan, matchCase } from './util.js';
import { NNBSP, NBSP, title, caseLocale } from '../text.js';

const QUOTES = {
  ro: { open: '„', close: '”' },
  en: { open: '“', close: '”' },
  fr: { open: '«' + NNBSP, close: NNBSP + '»' },
  es: { open: '«', close: '»' },
  pt: { open: '“', close: '”' },
  de: { open: '„', close: '“' },
  it: { open: '«', close: '»' },
  nl: { open: '“', close: '”' },
};

// Convenții tipografice pe limbă. Un pachet de reguli le poate declara (sau înlocui) prin câmpurile
//   typo: { dash: '—', quotes: ['„', '“'] }   (quotes: null = regula comună de ghilimele nu se aplică limbii)
// Câmpurile `dash`/`quotes` ale pachetelor existente sunt mesaje ale regulilor proprii și nu se citesc aici.
const DASH = { ru: '—', uk: '—', bg: '—', rue: '—' };
const dashOf = (ctx) => {
  const d = ctx.pack?.typo?.dash;
  return typeof d === 'string' && d ? d : DASH[ctx.lang] || '–';
};
const quotesOf = (ctx) => {
  const t = ctx.pack?.typo;
  if (t && 'quotes' in t) return Array.isArray(t.quotes) && t.quotes.length === 2 ? { open: t.quotes[0], close: t.quotes[1] } : null;
  return QUOTES[ctx.lang] || null;
};

// Reduplicări legitime în toate limbile (râs, interjecții, onomatopee, apeluri): nu sunt „cuvânt repetat”.
const REDUP_OK = new Set('ha hah haha hi hihi ho hoho he hehe ho ah oh eh uh um hm hmm mm bye bla blah tuk tic tac tic-tac boom bum ding dong yo yo-yo mama papa baba nana dada gaga cha chu choo'.split(' '));
// coduri de limbă / enumerări de abrevieri („en, de, fr”): „în en, en, fr” nu este o repetiție
const CODE_LIST_AFTER = /^,\s*\p{Ll}{2,3}\b/u;

/** Fragmentul fără spații din jurul lui `pos` arată a adresă/cale/domeniu (example.com/a?b=c, foo.bar,baz)? */
function inPathLike(text, pos) {
  let a = pos;
  while (a > 0 && pos - a < 120 && !/\s/.test(text[a - 1])) a--;
  let b = pos;
  while (b < text.length && b - pos < 120 && !/\s/.test(text[b])) b++;
  const chunk = text.slice(a, b);
  return /[\p{L}\p{N}-]\.(?:com|org|net|edu|gov|io|info|eu|ro|de|fr|es|it|pt|uk|ru|tr|hu|pl|cz|sk|hr|rs|bg|mk|gr|al|am|ua|by|nl|be|ch|at|dev|app|ai)(?![\p{L}\p{N}])/iu.test(chunk) || /[\/\\=&#]/.test(chunk) || /^[\p{L}\p{N}_-]+\.[a-z]{2,6}[?,]/iu.test(chunk);
}

export const commonRules = [
  rule('DOUBLE_SPACE', 'typography', (ctx) => {
    scan(ctx, /(?<=\S) {2,}(?=\S)/g, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [' '],
      msg: M('Spații multiple', 'Multiple spaces', { fr: 'Espaces multiples', es: 'Espacios múltiples' }),
    }));
  }),

  rule('SPACE_BEFORE_PUNCT', 'punctuation', (ctx) => {
    const re = ctx.lang === 'fr' ? /(?<=[\p{L}\p{N})"”»])[ \t]+([,.…])(?=\s|$)/gu : /(?<=[\p{L}\p{N})"”»])[ \t]+([,.;:!?…])(?=\s|$)/gu;
    scan(ctx, re, (m) => {
      if (ctx.protectedAt(m.index)) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [m[1]],
        msg: M('Spațiu în plus înaintea semnului de punctuație', 'Remove the space before the punctuation mark', {
          fr: 'Espace superflue avant la ponctuation',
          es: 'Sobra el espacio antes del signo de puntuación',
        }),
      };
    });
  }),

  rule('SPACE_AFTER_PUNCT', 'punctuation', (ctx) => {
    scan(ctx, /(?<=\p{L}{2})([,;!?])(?=\p{L})/gu, (m) => {
      if (ctx.protectedAt(m.index) || inPathLike(ctx.text, m.index)) return null;
      return {
        offset: m.index,
        length: 1,
        // în franceză „; ! ?” cer și spațiu fin înainte: le reparăm odată, ca a doua trecere să nu mai găsească nimic
        rep: [(ctx.lang === 'fr' && m[1] !== ',' ? NNBSP : '') + m[1] + ' '],
        msg: M('Lipsește spațiul după semnul de punctuație', 'Missing space after punctuation', {
          fr: 'Espace manquante après la ponctuation',
          es: 'Falta un espacio tras el signo de puntuación',
        }),
      };
    });
    scan(ctx, /(?<=\p{L}{2})([.:])(?=\p{Lu}\p{Ll})/gu, (m) => {
      if (ctx.protectedAt(m.index) || inPathLike(ctx.text, m.index)) return null;
      const before = ctx.text.slice(Math.max(0, m.index - 12), m.index);
      if (/[\p{L}\p{N}]\.[\p{L}\p{N}]*$/u.test(before)) return null; // e.g., foo.bar.Baz
      return {
        offset: m.index,
        length: 1,
        rep: [m[1] + ' '],
        msg: M('Lipsește spațiul după punct', 'Missing space after the full stop', {
          fr: 'Espace manquante après le point',
          es: 'Falta un espacio tras el punto',
        }),
      };
    });
  }),

  rule('PUNCT_REPEAT', 'punctuation', (ctx) => {
    scan(ctx, /,{2,}|;{2,}|(?<![.…])\.\.(?![.…])|,\./g, (m) => ({
      offset: m.index,
      length: m[0].length,
      // în franceză „;” primește spațiu fin înainte (altfel o a doua trecere ar mai avea de reparat)
      rep: [m[0] === ',.' ? '.' : ctx.lang === 'fr' && m[0][0] === ';' && /[\p{L}\p{N})»”]/u.test(ctx.text[m.index - 1] || '') ? NNBSP + ';' : m[0][0]],
      msg: M('Semn de punctuație dublat', 'Repeated punctuation', { fr: 'Ponctuation répétée', es: 'Puntuación repetida' }),
    }));
  }),

  rule('REPEATED_WORD', 'grammar', (ctx) => {
    const ok = ctx.pack?.repeatOk || new Set();
    const w = ctx.words;
    for (let i = 1; i < w.length; i++) {
      const a = w[i - 1];
      const b = w[i];
      if (a.type !== 'word' || b.type !== 'word') continue;
      if (/\S/.test(ctx.text.slice(a.end, b.start)) || b.start === a.end) continue;
      const x = a.text.toLowerCase();
      if (x.length < 2 || x !== b.text.toLowerCase() || ok.has(x) || REDUP_OK.has(x)) continue;
      if (x.length <= 3 && CODE_LIST_AFTER.test(ctx.text.slice(b.end, b.end + 8))) continue;
      // trei repetări („ha ha ha”, „da da da”) sunt întotdeauna intenționate
      if (i >= 2 && w[i - 2].text.toLowerCase() === x && !/\S/.test(ctx.text.slice(w[i - 2].end, a.start))) continue;
      if (i + 1 < w.length && w[i + 1].text.toLowerCase() === x && !/\S/.test(ctx.text.slice(b.end, w[i + 1].start))) continue;
      ctx.add({
        offset: a.end,
        length: b.end - a.end,
        rep: [''],
        msg: M('Cuvânt repetat', 'Repeated word', { fr: 'Mot répété', es: 'Palabra repetida' }),
      });
    }
  }),

  rule('SENTENCE_CAPITAL', 'grammar', (ctx) => {
    // armeană: punctul „.” (mijaket) desparte părți de frază, nu propoziții (sfârșitul este „։”)
    if (ctx.lang === 'hy') return;
    const abbr = ctx.pack?.abbr || new Set();
    const loc = caseLocale(ctx.lang);
    scan(ctx, /(?<!\p{L})(\p{L}{3,64})\.( {1,8})(\p{Ll}{2,64}(?![\p{L}\p{M}\p{N}])|\p{Ll}(?=[ '’]))/gu, (m) => {
      const prev = m[1].toLowerCase();
      if (abbr.has(prev) || ctx.protectedAt(m.index)) return null;
      // enumerări de coduri/abrevieri minuscule („ro, fr, es”) la început de rând: nu sunt propoziții
      if (m[3].length <= 3 && /^,\s*\p{Ll}{2,3}\b/u.test(ctx.text.slice(m.index + m[0].length, m.index + m[0].length + 8))) return null;
      const lead = ctx.text.slice(Math.max(0, m.index - 2), m.index);
      if (/\./.test(lead)) return null; // ex. „e.g. word”
      const start = m.index + m[1].length + 1 + m[2].length;
      return {
        offset: start,
        length: m[3].length,
        rep: [title(m[3], loc)],
        msg: M('Propoziția începe cu literă mică', 'Sentence should start with a capital letter', {
          fr: 'La phrase doit commencer par une majuscule',
          es: 'La oración debe comenzar con mayúscula',
        }),
      };
    });
  }),

  rule('UNPAIRED_BRACKET', 'punctuation', (ctx) => {
    const pairs = { ')': '(', ']': '[', '}': '{' };
    const stack = [];
    const t = ctx.text;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      // emoticoane: :( ;) :-) =) :'( — nu sunt paranteze
      if ((c === '(' || c === ')') && /(?:^|[\s(])[:;=8xX][-o^']?$/.test(t.slice(Math.max(0, i - 3), i)) && !/\p{L}/u.test(t[i + 1] || '')) continue;
      if ('([{'.includes(c)) {
        stack.push({ c, i });
      } else if (pairs[c]) {
        // enumerări „a)” / „1)” și emoticoane „:)” nu sunt paranteze
        const before = t.slice(Math.max(0, i - 3), i);
        if (c === ')' && (/(^|\s)[\p{L}\p{N}]{1,2}$/u.test(before) || /[:;=8][-o^]?$/.test(before))) {
          const top = stack[stack.length - 1];
          if (!top) continue;
        }
        if (stack.length && stack[stack.length - 1].c === pairs[c]) stack.pop();
        else ctx.add({ offset: i, length: 1, rep: [''], msg: M('Paranteză închisă fără pereche', 'Closing bracket without opening one', { fr: 'Parenthèse fermante sans ouvrante', es: 'Paréntesis de cierre sin apertura' }) });
      }
    }
    for (const s of stack) {
      ctx.add({ offset: s.i, length: 1, rep: [], msg: M('Paranteză neînchisă', 'Unclosed bracket', { fr: 'Parenthèse non fermée', es: 'Paréntesis sin cerrar' }) });
    }
  }),

  rule('TYPOGRAPHIC_QUOTES', 'typography', (ctx) => {
    const q = quotesOf(ctx);
    if (!q || ['en', 'pt', 'nl'].includes(ctx.lang)) return; // ghilimelele drepte sunt acceptate curent în aceste limbi
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"') idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    const msg = M('Folosiți ghilimele tipografice', 'Use typographic quotation marks', { fr: 'Utilisez les guillemets typographiques', es: 'Use comillas tipográficas' });
    for (let k = 0; k < idx.length; k += 2) {
      let [a, b] = [idx[k], idx[k + 1]];
      let aLen = 1;
      let bStart = b;
      let bLen = 1;
      if (ctx.lang === 'fr') {
        if (ctx.text[a + 1] === ' ') aLen = 2;
        if (ctx.text[b - 1] === ' ') {
          bStart = b - 1;
          bLen = 2;
        }
      }
      ctx.add({ offset: a, length: aLen, rep: [q.open], msg });
      ctx.add({ offset: bStart, length: bLen, rep: [q.close], msg });
    }
  }),

  rule('WRONG_OPEN_QUOTE', 'typography', (ctx) => {
    const target = { ro: '„', de: '„', fr: '«' + NNBSP, es: '«' }[ctx.lang];
    if (!target) return;
    const closeTo = { ro: '”', de: '“', fr: NNBSP + '»', es: '»' }[ctx.lang];
    const msg = M('Ghilimele de deschidere nepotrivite limbii', 'Opening quote does not match the language convention', { fr: 'Guillemet ouvrant inadapté', es: 'Comilla de apertura inadecuada' });
    // doar “ în poziție de DESCHIDERE (început, după spațiu, paranteză, linie de dialog): în germană/română „…“ închide cu “, iar acolo nu se atinge
    scan(ctx, /(?<=^|[\s(\[{\u2014\u2013-])“(?=[^\s])/gmu, (m) => {
      // spaniola: “…” este nivelul al doilea legitim, în interiorul «…»
      if (ctx.lang === 'es') {
        const before = ctx.text.slice(0, m.index);
        if (before.lastIndexOf('«') > before.lastIndexOf('»')) return null;
      }
      // perechea: primul ” care urmează (înaintea altei deschideri) se aliniază la convenția limbii
      const rest = ctx.text.slice(m.index + 1);
      const k = rest.search(/[”“„«]/u);
      if (k >= 0 && rest[k] === '”' && closeTo !== '”') {
        const closeAt = m.index + 1 + k;
        ctx.add({ offset: closeAt, length: 1, rep: [closeTo], msg });
      }
      return { offset: m.index, length: 1, rep: [target], msg };
    });
  }),

  rule('SPACED_HYPHEN', 'typography', (ctx) => {
    scan(ctx, /(?<=\p{L}) - (?=\p{L})/gu, (m) => ({
      offset: m.index,
      length: 3,
      rep: [` ${dashOf(ctx)} `],
      msg: dashOf(ctx) === '—'
        ? M('Folosiți linia de pauză (—) cu spații', 'Use an em dash (—) with spaces', { ru: 'Используйте тире (—) с пробелами', uk: 'Використовуйте тире (—) з пробілами', bg: 'Използвайте тире (—) с интервали' })
        : M('Folosiți linia de pauză (–) cu spații', 'Use an en dash (–) with spaces', { fr: 'Utilisez le tiret demi-cadratin (–)', es: 'Use la raya o el guion largo (–)' }),
    }));
  }),

  rule('UNIT_SPACE', 'typography', (ctx) => {
    scan(ctx, /(?<![\p{L}\p{N}])(\d+(?:[.,]\d+)?)(km|kg|cm|mm|ml|mg|MB|GB|TB|kB|kHz|MHz|GHz|Hz|kW|kWh)(?![\p{L}\p{N}])/gu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [`${m[1]}${NBSP}${m[2]}`],
      msg: M('Spațiu între număr și unitatea de măsură', 'Put a (non-breaking) space between number and unit', { fr: 'Espace entre le nombre et l’unité', es: 'Espacio entre número y unidad' }),
    }));
  }),

  rule('SPACE_BEFORE_CLOSE_BRACKET', 'typography', (ctx) => {
    scan(ctx, /(?<![:;=8xX][-o^']?)\( +(?=\p{L})|(?<=\p{L}) +\)/gu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [m[0].trim()],
      msg: M('Spațiu în plus lângă paranteză', 'Extra space next to bracket', { fr: 'Espace superflue près de la parenthèse', es: 'Espacio sobrante junto al paréntesis' }),
    }));
  }),
];
