// Pravidlá pre slovenčinu pre ERATA – vlastná formulácia (clean-room) podľa znalosti kodifikovanej normy
// (Pravidlá slovenského pravopisu, STN 01 6910); bez pravidiel, zoznamov či dát iných korektorov.
// Pachet de reguli pentru slovacă: puține reguli, de înaltă precizie; mesajele sunt în ro/en/sk.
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

export const skPack = {
  abbr: L('atď apod napr tzv tzn resp príp str č čl ods obr tab ing mgr mudr judr phdr rndr bc doc prof dr sv ul nám tel phd csc drsc artd roč stor tis mil mld zb kap porov pozn'),
  repeatOk: L('si to'),
};

const msgPravopis = M('Formă greșită; scrierea corectă este alta', 'Misspelling; use the standard form', { sk: 'Nesprávny tvar; správne sa píše inak' });
const msgBy = M('Particula „by” se scrie separat: by som, aby sme, keby ste', '“by” is written separately: by som, aby sme, keby ste', { sk: 'Píše sa oddelene: by som, aby sme, keby ste' });
const msgS = M('Cu instrumentalul se folosește prepoziția „s/so”', 'The instrumental takes the preposition “s/so”', { sk: 'S inštrumentálom sa spája predložka „s/so“' });
const msgZ = M('Cu genitivul se folosește prepoziția „z/zo”', 'The genitive takes the preposition “z/zo”', { sk: 'S genitívom sa spája predložka „z/zo“' });
const msgBoh = M('Bohemism; forma literară slovacă este alta', 'Czech loan; standard Slovak uses another word', { sk: 'Bohemizmus; spisovne sa používa iný výraz' });

const MESIAC_GEN = 'januára|februára|marca|apríla|mája|júna|júla|augusta|septembra|októbra|novembra|decembra';
const cap = (s) => s.split('|').map((w) => w[0].toUpperCase() + w.slice(1)).join('|');

const ZE_PO = L(`viem vieš vie vieme viete vedia vedel vedela vedeli vedieť myslím myslíš myslí myslíme myslíte myslia myslel myslela mysleli
  povedal povedala povedali poviem povie povedať hovorí hovorím hovoril hovorila hovoria tvrdí tvrdím tvrdil tvrdila
  dúfam dúfa dúfame dúfal dúfala verím verí veríme veril verila vidím vidíš vidí videl videla počul počula cítim cíti
  zistil zistila zistili napísal napísala oznámil oznámila pravda jasné zrejmé isté možné škoda tom tým toho tomu preto sa`);
const LEBO_VYNIMKY = L(`ale alebo ani len iba práve hlavne najmä zvlášť predovšetkým možno snáď asi zrejme pravdepodobne tiež taktiež
  nielen nie buď jednak jednoducho čiastočne totiž však avšak teda predsa ešte vlastne skôr skrátka určite rozhodne výhradne
  výlučne iného hneď potom tak keď keby aby ktorý ktorá ktoré ktorí čo dokonca iste síce jedine vraj údajne nuž veď
  napríklad respektíve prípadne akurát proste preto`);
const KRATKE_OK = L('sa si ma ho mu ju');

const ODPORUCAM = { em: 'am', eš: 'aš', e: 'a', eme: 'ame', ete: 'ate', ú: 'ajú' };
const LIST = { dopis: 'list', dopisu: 'listu', dopisom: 'listom', dopisy: 'listy', dopisov: 'listov' };

export const skRules = [
  fixTable('SK_PRAVOPIS', 'spelling', [
    [/\bnieje\b/giu, 'nie je', msgPravopis],
    [/\bniesom\b/giu, 'nie som', msgPravopis],
    [/\bniesi\b/giu, 'nie si', msgPravopis],
    [/\bniesme\b/giu, 'nie sme', msgPravopis],
    [/\bnies[uú]\b/giu, 'nie sú', msgPravopis],
    [/\bk(?:ôli|voli)\b/giu, 'kvôli', msgPravopis],
    [/\bštandartn(\p{L}+)\b/giu, (m) => `štandardn${m[1]}`, msgPravopis],
    [/\bdvomi\b/giu, 'dvoma', msgPravopis],
    [/\bobomi\b/giu, 'oboma', msgPravopis],
    [/\bsamozdrejm(\p{L}+)\b/giu, (m) => `samozrejm${m[1]}`, msgPravopis],
    [/\bpredca\b/giu, 'predsa', msgPravopis],
    [/\bvpohode\b/giu, 'v pohode', msgPravopis],
    [/\bvporiadku\b/giu, 'v poriadku', msgPravopis],
    [/\bna ozaj\b/giu, 'naozaj', msgPravopis],
    [/\bza tiaľ\b/giu, 'zatiaľ', msgPravopis],
    [/\bna späť\b/giu, 'naspäť', msgPravopis],
  ], { autofix: true }),

  fixTable('SK_BY_SOM', 'grammar', [[/\b(a|ke)?by(som|si|sme|ste)\b/giu, (m) => `${m[1] || ''}by ${m[2]}`, msgBy]], { autofix: true }),

  fixTable('SK_S_Z', 'grammar', [
    [/\bzo mnou\b/giu, 'so mnou', msgS],
    [/\bzo? sebou\b/giu, 'so sebou', msgS],
    [/\bz (tebou|ním|ňou|nami|vami|nimi|tým|kým|niekým|nikým|čím)\b/giu, (m) => `s ${m[1]}`, msgS],
    [/\bso mňa\b/giu, 'zo mňa', msgZ],
    [/\bso? seba\b/giu, 'zo seba', msgZ],
    [/\bs (toho|teba|neho|nej|nich|nás|vás|čoho|ničoho|niečoho)\b/giu, (m) => `z ${m[1]}`, msgZ],
  ], { autofix: true }),

  commaRule('SK_CIARKA_ZE', 'že', (w) => ZE_PO.has(w), M('Virgulă înainte de „že”', 'Put a comma before “že”', { sk: 'Pred spojkou „že“ sa píše čiarka' })),
  commaRule(
    'SK_CIARKA_LEBO',
    'pretože|lebo',
    unlessAfter(LEBO_VYNIMKY, KRATKE_OK),
    M('Virgulă înaintea conjuncției cauzale', 'Put a comma before the causal conjunction', { sk: 'Pred spojkou „lebo / pretože“ sa píše čiarka' }),
  ),

  // Mesiace a dni s malým písmenom – len v istom kontexte (dátum, „v januári“, „v pondelok“); priezviská Sobota, Piatok ostávajú.
  lowerNameRule(
    'SK_MESIACE_DNI',
    [
      [new RegExp(`${NB}(\\d{1,2}\\. ?)(${cap(MESIAC_GEN)})${NA}`, 'gu'), true],
      [new RegExp(`${NB}([Vv]o? )(Januári|Marci|Apríli|Máji|Júni|Júli|Septembri|Októbri|Decembri|Pondelok|Utorok|Stredu|Štvrtok|Piatok|Sobotu|Nedeľu)${NA}(?! \\p{Lu})`, 'gu'), false],
    ],
    M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { sk: 'Názvy mesiacov a dní sa píšu s malým písmenom' }),
  ),

  rule('SK_DATUM_MEDZERY', 'typography', (ctx) => {
    const msg = M('În date, după punct se lasă spațiu (5. 1. 2024)', 'In dates put a space after each full stop (5. 1. 2024)', { sk: 'V dátume sa za bodkou píše medzera (5. 1. 2024)' });
    scan(ctx, /(?<![\p{L}\p{N}_.,/\-])(\d{1,2})\.(\d{1,2})\.((?:19|20)\d{2})(?![\p{L}\p{N}_/\-]|\.\d)/gu, (m) => {
      if (+m[1] < 1 || +m[1] > 31 || +m[2] < 1 || +m[2] > 12 || ctx.protectedAt(m.index)) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}. ${m[2]}. ${m[3]}`], msg };
    });
    scan(ctx, new RegExp(`(?<![\\p{L}\\p{N}_.,/\\-])(\\d{1,2})\\.(${MESIAC_GEN})${NA}`, 'giu'), (m) => ({ offset: m.index, length: m[0].length, rep: [`${m[1]}. ${m[2]}`], msg, autofix: true }));
  }),

  yearRangeRule('SK_ROZSAH_POMLCKA', M('Interval de ani: folosiți linia de pauză (–)', 'Year range: use an en dash (–)', { sk: 'V rozsahu rokov sa píše pomlčka (–), nie spojovník' })),

  quotesRule('SK_UVODZOVKY', '„', '“', M('Ghilimelele slovace sunt „…“', 'Slovak quotation marks are „…“', { sk: 'Slovenské úvodzovky sú „…“' })),

  fixTable('SK_BOHEMIZMY', 'style', [
    [/\bkľudne\b/giu, 'pokojne', msgBoh],
    [/\bkľudn(ý|á|é|ého|ej|ú|om|ým|í|ých|ými|ému)\b/giu, (m) => `pokojn${m[1]}`, msgBoh],
    [/\bv kľude\b/giu, 'v pokoji', msgBoh],
    [/\bkľud\b/giu, 'pokoj', msgBoh],
    [/\bnaviac\b/giu, 'navyše', msgBoh],
    [/\bzrovna\b/giu, 'práve', msgBoh],
    [/\bdoporučuj(em|eš|eme|ete|e|ú)\b/giu, (m) => `odporúč${ODPORUCAM[m[1].toLowerCase()]}`, msgBoh],
    [/\bdoporuči(ť|l|la|li|lo|m|š|me|te|a)\b/giu, (m) => `odporuči${m[1]}`, msgBoh],
    [/\bjedná sa o\b/giu, 'ide o', msgBoh],
    [/\bakonáhle\b/giu, 'len čo', msgBoh],
    [/\b(dopis(?:u|om|y|ov)?)\b/giu, (m) => LIST[m[1].toLowerCase()], msgBoh],
  ], { pr: 4 }),

  abbrDotRule('SK_SKRATKY', 'atď apod napr tzv tzn', M('Abrevierea se scrie cu punct', 'This abbreviation takes a full stop', { sk: 'Za skratkou sa píše bodka' })),
];
