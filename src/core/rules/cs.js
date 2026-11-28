// Pravidla pro češtinu pro ERATA – vlastní formulace (clean-room) podle znalosti kodifikované normy
// (Pravidla českého pravopisu, ČSN 01 6910); bez pravidel, seznamů či dat jiných korektorů.
// Pachet de reguli pentru cehă: puține reguli, de înaltă precizie; mesajele sunt în ro/en/cs.
import { M, rule, scan, uni, matchCase } from './util.js';

// ---- utilitare locale (repetate în fiecare pachet: fișierele comune nu se modifică) ----
const L = (s) => new Set(s.split(/\s+/).filter(Boolean));
const NB = '(?<![\\p{L}\\p{N}_])'; // limită de cuvânt Unicode, la stânga
const NA = '(?![\\p{L}\\p{N}_])'; // … și la dreapta

/** Tabel de substituții ca `tableRule`, dar cu `autofix`/`pr` și fără potriviri în URL-uri/e-mailuri. */
function fixTable(id, cat, table, { autofix = false, pr } = {}) {
  return rule(id, cat, (ctx) => {
    for (const [pattern, repl, msg] of table) {
      const local = uni(pattern);
      scan(ctx, pattern, (m) => {
        if (ctx.protectedAt(m.index)) return null;
        return { offset: m.index, length: m[0].length, rep: [matchCase(m[0], typeof repl === 'function' ? repl(m) : m[0].replace(local, repl))], msg, autofix, pr };
      });
    }
  });
}

/** Virgulă lipsă înaintea unei conjuncții: `need(cuvântul precedent, cu litere mici)` decide dacă se semnalează. */
function commaRule(id, conj, need, msg) {
  const re = new RegExp(`${NB}(\\p{L}+)( +)(${conj})(?![\\p{L}\\p{N}_-])`, 'giu');
  return rule(id, 'punctuation', (ctx) => {
    scan(ctx, re, (m) => (need(m[1].toLowerCase()) && !ctx.protectedAt(m.index) ? { offset: m.index, length: m[0].length, rep: [`${m[1]}, ${m[3]}`], msg } : null));
  });
}
/** Pentru conjuncțiile care cer mereu virgulă: semnalăm după orice cuvânt, în afară de particulele/conjuncțiile din `except`. */
const unlessAfter = (except, shortOk) => (w) => !except.has(w) && (w.length >= 3 || shortOk.has(w));

/** Ghilimele drepte "…" → ghilimelele limbii; doar sugestie de stil, doar pentru perechi clare. */
function quotesRule(id, open, close, msg) {
  return rule(id, 'style', (ctx) => {
    const t = ctx.text;
    const idx = [];
    for (let i = 0; i < t.length; i++) if (t[i] === '"' && !ctx.protectedAt(i)) idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    for (let k = 0; k < idx.length; k += 2) {
      const a = idx[k];
      const b = idx[k + 1];
      if (b - a < 2) return;
      if (a > 0 && !/[\s(\[—–]/u.test(t[a - 1])) return;
      if (/\s/.test(t[a + 1]) || /\s/.test(t[b - 1])) return;
      if (b + 1 < t.length && /[\p{L}\p{N}]/u.test(t[b + 1])) return;
    }
    for (let k = 0; k < idx.length; k += 2) {
      ctx.add({ offset: idx[k], length: 1, rep: [open], msg });
      ctx.add({ offset: idx[k + 1], length: 1, rep: [close], msg });
    }
  });
}

/** Interval de ani scris cu cratimă (1939-1945) → linie de pauză scurtă (1939–1945). */
function yearRangeRule(id, msg) {
  return rule(id, 'typography', (ctx) => {
    scan(ctx, /(?<![\p{L}\p{N}_\-–/.,:])(1\d{3}|20\d{2})-(1\d{3}|20\d{2})(?![\p{L}\p{N}_\-–/]|[.,:]\d)/gu, (m) => {
      if (+m[2] <= +m[1] || ctx.protectedAt(m.index)) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}–${m[2]}`], msg };
    });
  });
}

/** Abrevieri care cer punct (scrise aici fără punct; se semnalează forma cu literă mică și cea cu inițială majusculă). */
function abbrDotRule(id, words, msg, extra, more) {
  const all = words.split(' ').flatMap((w) => [w, w[0].toUpperCase() + w.slice(1)]).join('|');
  const re = new RegExp(`(?<![\\p{L}\\p{N}_.\\-/@'’])(${all})(?=[ \\u00a0,;:)\\n]|$)`, 'gu');
  return rule(id, 'punctuation', (ctx) => {
    scan(ctx, re, (m) => {
      if (ctx.protectedAt(m.index) || (extra && !extra(m, ctx))) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[0]}.`], msg, autofix: true };
    });
    if (more) more(ctx);
  });
}

/** Nume de luni/zile scrise cu majusculă într-un context sigur: specs = [[regex cu grupurile (context)(nume), autofix]]. */
function lowerNameRule(id, specs, msg) {
  return rule(id, 'grammar', (ctx) => {
    for (const [re, autofix] of specs) {
      scan(ctx, re, (m) => ({ offset: m.index + m[1].length, length: m[2].length, rep: [m[2].toLowerCase()], msg, autofix }));
    }
  });
}

export const csPack = {
  abbr: L('viz atd apod např tzv tj tzn mj resp popř příp str č čl odst obr tab ing mgr mudr judr phdr rndr bc doc prof dr sv ul nám tel csc drsc phd dis roč stol tis mil mld sb zák kap srov pozn'),
  repeatOk: L('se to je'),
};

const msgPravopis = M('Formă greșită; scrierea corectă este alta', 'Misspelling; use the standard form', { cs: 'Chybný tvar; správně se píše jinak' });
const msgBy = M('Forme corecte ale condiționalului: bych, bys, bychom, byste', 'Standard conditional forms: bych, bys, bychom, byste', { cs: 'Spisovné tvary kondicionálu: bych, bys, bychom, byste' });
const msgMne = M('„mně” (dativ/locativ) – „mě” (genitiv/acuzativ)', '“mně” (dative/locative) vs “mě” (genitive/accusative)', { cs: '„mně“ je 3. a 6. pád, „mě“ 2. a 4. pád' });
const msgSZ = M('Cu instrumentalul se folosește prepoziția „s/se”', 'The instrumental takes the preposition “s/se”', { cs: 'Se 7. pádem se pojí předložka „s/se“' });
const msgPleo = M('Pleonasm', 'Redundant wording', { cs: 'Pleonasmus (nadbytečné slovo)' });

const MESIC_GEN = 'ledna|února|března|dubna|května|června|července|srpna|září|října|listopadu|prosince';
const cap = (s) => s.split('|').map((w) => w[0].toUpperCase() + w.slice(1)).join('|');

// „že” po těchto slovech vždy uvozuje vedlejší větu → čárka.
const ZE_PO = L(`vím víš ví víme víte vědí věděl věděla věděli vědět myslím myslíš myslí myslíme myslíte myslel myslela mysleli
  říká říkám říkal říkala říkali řekl řekla řekli řeknu řekne říct tvrdí tvrdím tvrdil tvrdila doufám doufá doufáme doufal doufala
  věřím věří věříme věřil věřila vidím vidíš vidí viděl viděla slyšel slyšela cítím cítí zjistil zjistila zjistili napsal napsala
  oznámil oznámila pravda jasné zřejmé jisté možné škoda tom tím toho tomu proto se`);
// Před „protože“ čárka nestojí jen po spojkách a vytýkacích/modálních částicích (čárka je pak před nimi).
const PROTOZE_VYJIMKY = L(`ale nebo anebo ani jen jenom jenže pouze právě hlavně zejména zvláště zvlášť především možná snad asi
  nejspíš nejspíše patrně zřejmě pravděpodobně také taky též nejen nikoli nikoliv buď jednak třeba prostě jednoduše částečně zčásti
  totiž však ovšem tedy tudíž přece ještě teprve vlastně spíš spíše zkrátka čistě určitě rozhodně výhradně výlučně jiné hned již
  pak potom tak proto když kdyby pokud aby který která které kteří jež což nýbrž avšak dokonce jistě sice jedině leda prý údajně
  například respektive případně eventuálně možná`);
const KRATKA_OK = L('se si mě ho mu ji');

export const csRules = [
  fixTable('CS_PRAVOPIS', 'spelling', [
    [/\bv[yý]jímk(\p{L}+)\b/giu, (m) => `výjimk${m[1]}`, msgPravopis],
    [/\bv[yý]jímečn(\p{L}+)\b/giu, (m) => `výjimečn${m[1]}`, msgPravopis],
    [/\bstandartn(\p{L}+)\b/giu, (m) => `standardn${m[1]}`, msgPravopis],
    [/\bsamozdřejm(\p{L}+)\b/giu, (m) => `samozřejm${m[1]}`, msgPravopis],
    [/\bnarozdíl\b/giu, 'na rozdíl', msgPravopis],
    [/\bkdyžtak\b/giu, 'když tak', msgPravopis],
    [/\bvpořádku\b/giu, 'v pořádku', msgPravopis],
    [/\bspátky\b/giu, 'zpátky', msgPravopis],
    [/\bdvěmi\b/giu, 'dvěma', msgPravopis],
    [/\boběmi\b/giu, 'oběma', msgPravopis],
    [/\bpřez\b/giu, 'přes', msgPravopis],
    [/\b(?:zkrz|skrs)\b/giu, 'skrz', msgPravopis],
    [/\bzprávn(ě|ý|á|é|ého|ou|ým|ých|ému)\b/giu, (m) => `správn${m[1]}`, msgPravopis],
  ], { autofix: true }),

  fixTable('CS_BY_JSME', 'grammar', [
    [/\b(a|kdy)?by jsi (se|si)\b/giu, (m) => `${m[1] || ''}by ${m[2].toLowerCase() === 'se' ? 'ses' : 'sis'}`, msgBy],
    [/\b(a|kdy)?by jsi\b(?! s[ei]\b)/giu, (m) => `${m[1] || ''}bys`, msgBy],
    [/\b(a|kdy)?by jsme\b/giu, (m) => `${m[1] || ''}bychom`, msgBy],
    [/\b(a|kdy)?by jste\b/giu, (m) => `${m[1] || ''}byste`, msgBy],
    [/\b(a|kdy)?by jsem\b/giu, (m) => `${m[1] || ''}bych`, msgBy],
    [/\b(a|kdy)?bysme\b/giu, (m) => `${m[1] || ''}bychom`, msgBy],
    [/\b(a|kdy)?bysem\b/giu, (m) => `${m[1] || ''}bych`, msgBy],
  ], { autofix: true }),

  fixTable('CS_ME_MNE', 'grammar', [
    [/\b(ke|k|kvůli|proti|naproti|vůči) mě\b/giu, (m) => `${m[1].toLowerCase() === 'k' ? `${m[1]}e` : m[1]} mně`, msgMne],
    [/\b(beze|ode|pro|u|do|ze|podle|vedle|kolem|bez|od|z) mně\b/giu, (m) => `${/^(?:bez|od|z)$/iu.test(m[1]) ? `${m[1]}e` : m[1]} mě`, msgMne],
  ], { autofix: true }),

  fixTable('CS_S_Z', 'grammar', [
    [/\bze mnou\b/giu, 'se mnou', msgSZ],
    [/\bz (tebou|ním|námi|vámi|nimi|tím|kým|někým|nikým|čím|sebou)\b/giu, (m) => `s ${m[1]}`, msgSZ],
  ], { autofix: true }),

  fixTable('CS_S_SEBOU', 'grammar', [
    [
      /\b(vzít|vzal|vzala|vzali|vzaly|vezmi|vezmu|vezmeš|vezme|vezmeme|vezmete|vezmou|vezměte|beru|bereš|bere|bereme|berete|berou|brát|bral|brala|brali)( si)? sebou\b/giu,
      (m) => `${m[1]}${m[2] || ''} s sebou`,
      M('„s sebou” (împreună cu sine) se scrie cu prepoziție', '“s sebou” (along with oneself) needs the preposition', { cs: 'Ve významu „spolu se sebou“ se píše „s sebou“' }),
    ],
  ]),

  commaRule('CS_CARKA_ZE', 'že', (w) => ZE_PO.has(w), M('Virgulă înainte de „že”', 'Put a comma before “že”', { cs: 'Před spojkou „že“ se píše čárka' })),
  commaRule(
    'CS_CARKA_PROTOZE',
    'protože|poněvadž|jelikož',
    unlessAfter(PROTOZE_VYJIMKY, KRATKA_OK),
    M('Virgulă înaintea conjuncției cauzale', 'Put a comma before the causal conjunction', { cs: 'Před spojkou „protože / poněvadž / jelikož“ se píše čárka' }),
  ),

  // Měsíce a dny s malým písmenem – jen v jistém kontextu (datum, „v lednu“, „v pondělí“); příjmení typu Sobota, Pátek zůstávají.
  lowerNameRule(
    'CS_MESICE_DNY',
    [
      [new RegExp(`${NB}(\\d{1,2}\\. ?)(${cap(MESIC_GEN)})${NA}`, 'gu'), true],
      [new RegExp(`${NB}([Vv]e? )(Lednu|Březnu|Dubnu|Květnu|Červnu|Červenci|Září|Říjnu|Prosinci|Pondělí|Úterý|Středu|Čtvrtek|Pátek|Sobotu|Neděli)${NA}(?! \\p{Lu})`, 'gu'), false],
    ],
    M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { cs: 'Názvy měsíců a dnů se píšou s malým písmenem' }),
  ),

  // Datum: za řadovou číslovkou s tečkou následuje mezera (5. 1. 2024, 5. ledna).
  rule('CS_DATUM_MEZERY', 'typography', (ctx) => {
    const msg = M('În date, după punct se lasă spațiu (5. 1. 2024)', 'In dates put a space after each full stop (5. 1. 2024)', { cs: 'V datu se za tečkou píše mezera (5. 1. 2024)' });
    scan(ctx, /(?<![\p{L}\p{N}_.,/\-])(\d{1,2})\.(\d{1,2})\.((?:19|20)\d{2})(?![\p{L}\p{N}_/\-]|\.\d)/gu, (m) => {
      if (+m[1] < 1 || +m[1] > 31 || +m[2] < 1 || +m[2] > 12 || ctx.protectedAt(m.index)) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}. ${m[2]}. ${m[3]}`], msg };
    });
    scan(ctx, new RegExp(`(?<![\\p{L}\\p{N}_.,/\\-])(\\d{1,2})\\.(${MESIC_GEN})${NA}`, 'giu'), (m) => ({ offset: m.index, length: m[0].length, rep: [`${m[1]}. ${m[2]}`], msg, autofix: true }));
  }),

  yearRangeRule('CS_ROZSAH_POMLCKA', M('Interval de ani: folosiți linia de pauză (–)', 'Year range: use an en dash (–)', { cs: 'V rozsahu letopočtů se píše pomlčka (–), ne spojovník' })),

  quotesRule('CS_UVOZOVKY', '„', '“', M('Ghilimelele cehe sunt „…“', 'Czech quotation marks are „…“', { cs: 'České uvozovky jsou „…“' })),

  fixTable('CS_PLEONASMUS', 'style', [
    [/\bnejoptimálnějš(\p{L}+)\b/giu, (m) => `optimáln${m[1]}`, M('„optimální” este deja superlativ', '“optimální” is already a superlative', { cs: '„Optimální“ se nestupňuje' })],
    [/\b(?:asi|zhruba|přibližně) cca\b|\bcca (?:asi|zhruba|přibližně)\b|\b(?:zhruba|přibližně) asi\b|\basi (?:zhruba|přibližně)\b/giu, 'asi', msgPleo],
    [/\bhlavní(ho|mu|m|mi|ch)? (protagonist\p{L}+)\b/giu, (m) => m[2], msgPleo],
  ], { pr: 4 }),

  abbrDotRule(
    'CS_ZKRATKY',
    'atd apod např tzv tzn tj',
    M('Abrevierea se scrie cu punct', 'This abbreviation takes a full stop', { cs: 'Za zkratkou se píše tečka' }),
    null,
    (ctx) => {
      // „viz“ je rozkazovací způsob slovesa vidět, ne zkratka → bez tečky
      scan(ctx, /(?<![\p{L}\p{N}_])([Vv]iz)\.(?= [\p{L}\p{N}])/gu, (m) => ({
        offset: m.index,
        length: m[0].length,
        rep: [m[1]],
        msg: M('„viz” nu este abreviere: fără punct', '“viz” is a verb form, not an abbreviation: no full stop', { cs: '„Viz“ není zkratka, píše se bez tečky' }),
        autofix: true,
      }));
    },
  ),
];
