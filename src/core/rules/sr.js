// Правила за српски језик (ћирилица и латиница), написана изворно за ERATA (clean-room).
// Норма: Правопис српскога језика (Матица српска, измењено издање 2010) и важеће нормативне граматике.
// Правила су намерно ужа од норме: бележе се само облици који су погрешни без обзира на контекст.
// Већина правила се пише једном, латиницом, а ћирилична варијанта се изводи пресловљавањем.
import { M, rule, scan, tableRule } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

// ---- пресловљавање латиница → ћирилица (за спискове речи и изворе регуларних израза) ----
const LAT = 'abvgdđežzijklmnoprstćufhcčš';
const CYR = 'абвгдђежзијклмнопрстћуфхцчш';
const DIG = { lj: 'љ', nj: 'њ', dž: 'џ' };
const up = (s) => s.toUpperCase();
function cyr(s) {
  return s.replace(/lj|nj|dž|Lj|Nj|Dž|LJ|NJ|DŽ|[a-zđžćčšA-ZĐŽĆČŠ]/g, (c) => {
    const low = c.toLowerCase();
    const isUp = c[0] !== low[0];
    const out = DIG[low] || CYR[LAT.indexOf(low)];
    if (!out) return c;
    return isUp ? up(out) : out;
  });
}
// Пресловљава извор регуларног израза, чувајући \b, \p{…}, (?: (?= (?<! $1 и {n,m}.
const KEEP = /(\\p\{[^}]+\}|\\.|\(\?<?[:=!]|\$\d|\{\d+,?\d*\})/;
const cyrSrc = (src) => src.split(KEEP).map((part, i) => (i % 2 ? part : cyr(part))).join('');
const same = (x) => x;

/** Један ред у латиници → два реда табеле (латиница + ћирилица). `repl`: ниска са $1 или (m, t) => ниска. */
function dual(src, repl, msg, flags = 'giu') {
  const mk = (source, t) => [new RegExp(source, flags), typeof repl === 'function' ? (m) => repl(m, t) : t === same ? repl : cyrSrc(repl), msg];
  return [mk(src, same), mk(cyrSrc(src), cyr)];
}
const duals = (rows) => rows.flatMap((r) => dual(...r));
const both = (words) => `${words}|${cyr(words)}`;

export const srPack = {
  abbr: L(both('dr mr prof g gđa gđica npr tj itd sl str br ul god din rsd mil mlrd tzv tel sv čl st up')),
  repeatOk: L(both('sam je da ne to tako jako vrlo')),
};

const CLITIC = 'ću|ćeš|će|ćemo|ćete';
// Основе честих глагола на -ти (инфинитив = основа + „ti”); ниједна се са „t(i)” не поклапа са именицом.
const VERB = 'bi|ima|zna|radi|pisa|čita|gleda|mora|hte|htje|vide|vidje|vole|volje|misli|govori|čeka|priča|igra|uči|kupi|napravi|uradi|da';

const MONTH_NOM = 'januar februar mart april maj jun jul avgust septembar oktobar novembar decembar'.split(' ');
const MONTH_GEN = 'januara februara marta aprila maja juna jula avgusta septembra oktobra novembra decembra'.split(' ');
const MONTH_LOC = 'januaru februaru martu aprilu maju junu julu avgustu septembru oktobru novembru decembru'.split(' ');
const DAY_FORMS = 'ponedeljak ponedeljka ponedjeljak ponedjeljka utorak utorka sredu srede srijedu srijede četvrtak četvrtka petak subotu subote nedelju nedelje nedjelju nedjelje'.split(' ');
const cap = (w) => w[0].toUpperCase() + w.slice(1);
const capAlt = (list) => list.flatMap((w) => [cap(w), cap(cyr(w))]).join('|');
const altBoth = (list) => list.flatMap((w) => [w, cyr(w)]).join('|');

const MSG = {
  neg: M('Negația „ne” se scrie separat de verb', 'The negation “ne” is written separately from the verb', { sr: 'Речца „не” пише се одвојено од глагола' }),
  necu: M('Se scrie legat: „neću”, „nemojte”', 'Written as one word: “neću”, “nemojte”', { sr: 'Пише се спојено: „нећу”, „немојте”' }),
  futur: M('Viitorul I al verbelor în -ti se scrie legat („radiću”)', 'Future I of -ti verbs is written as one word (“radiću”)', { sr: 'Футур I глагола на -ти пише се спојено („радићу”)' }),
  spell: M('Formă greșită; scrierea normată este alta', 'Incorrect form; the standard spelling differs', { sr: 'Неправилан облик; правопис прописује другачије писање' }),
  split: M('Se scrie în două cuvinte', 'Written as two words', { sr: 'Пише се одвојено' }),
  join: M('Se scrie într-un cuvânt', 'Written as one word', { sr: 'Пише се спојено' }),
  svo: M('Forma normată este „sve” (nu „svo”)', 'The standard form is “sve” (not “svo”)', { sr: 'Правилан облик је „све” (не „сво”)' }),
  obzirom: M('Se spune „s obzirom na”', 'The phrase is “s obzirom na”', { sr: 'Правилно је „с обзиром на”' }),
  ch: M('Aici se scrie „ć”, nu „č”', 'This word is spelled with “ć”, not “č”', { sr: 'Овде се пише „ћ”, а не „ч”' }),
  bih: M('Condițional: „ja bih”, „mi bismo”, „vi biste”', 'Conditional: “ja bih”, “mi bismo”, “vi biste”', { sr: 'Потенцијал: „ја бих”, „ми бисмо”, „ви бисте”' }),
  instr: M('Mijlocul se exprimă prin instrumental fără „sa”', 'Means/instrument takes the instrumental without “sa”', { sr: 'Средство се исказује инструменталом без предлога „са”' }),
  comma: M('Se pune virgulă înainte de „ali”', 'A comma is needed before “ali”', { sr: 'Испред „али” пише се запета' }),
  month: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { sr: 'Називи месеци и дана пишу се малим словом' }),
  ordinal: M('Numeralul ordinal scris cu cifre primește punct', 'An ordinal written in digits takes a full stop', { sr: 'Иза редног броја писаног цифрама ставља се тачка' }),
  dash: M('Între ani se folosește linia (–), nu cratima', 'Use an en dash (–) between years, not a hyphen', { sr: 'Између година пише се црта (–), а не цртица' }),
  quotes: M('Ghilimelele sârbești sunt „…”', 'Serbian quotation marks are „…”', { sr: 'Српски наводници су „…”' }),
  pleo: M('Pleonasm: un cuvânt este de prisos', 'Pleonasm: one word is redundant', { sr: 'Плеоназам: једна реч је сувишна' }),
  mixed: M('Litere din alt alfabet în interiorul cuvântului', 'Letters from another script inside the word', { sr: 'У речи су помешана ћирилична и латинична слова' }),
};

// ---- мешање писама у једној речи ----
const L2C = { a: 'а', e: 'е', o: 'о', j: 'ј', c: 'с', p: 'р', x: 'х', y: 'у', k: 'к', A: 'А', B: 'В', E: 'Е', K: 'К', M: 'М', H: 'Н', O: 'О', P: 'Р', C: 'С', T: 'Т', X: 'Х', J: 'Ј', Y: 'У' };
const C2L = Object.fromEntries(Object.entries(L2C).map(([l, c]) => [c, l]));
const IS_CYR = /\p{Script=Cyrillic}/u;
const IS_LAT = /\p{Script=Latin}/u;
export function fixMixedScript(part, toLatin = true) {
  let c = 0;
  let l = 0;
  for (const ch of part) {
    if (IS_CYR.test(ch)) c++;
    else if (IS_LAT.test(ch)) l++;
  }
  if (!c || !l || c + l < 3) return null;
  const map = c >= l ? L2C : toLatin ? C2L : null;
  if (!map) return null;
  const minor = c >= l ? IS_LAT : IS_CYR;
  let out = '';
  for (const ch of part) {
    if (minor.test(ch)) {
      if (!map[ch]) return null;
      out += map[ch];
    } else out += ch;
  }
  return out;
}

const OPT = { iji: 'i', ija: 'a', ije: 'o', iju: 'u', ijeg: 'og', ijem: 'om', ijih: 'ih', ijim: 'im', ijoj: 'oj' };
for (const [k, v] of Object.entries(OPT)) OPT[cyr(k)] = v;
const optimal = (m, t) => t('optimaln') + t(OPT[m[1].toLowerCase()] || 'i');

export const srRules = [
  tableRule('SR_NEGACIJA', 'spelling', [
    ...dual('\\bne(znam|znaš|zna|znamo|znate|znaju|mogu|možeš|može|možemo|možete|volim|voliš|želim|želiš|želi|smem|smeš|sme|smijem|smiješ|smije|treba|mora|moram|vidim|vidiš|razumem|razumijem)\\b', 'ne $1', MSG.neg),
    ...dual(`\\bne (${CLITIC})\\b`, 'ne$1', MSG.necu),
    ...dual('\\bne (mojte|mojmo)\\b', 'ne$1', MSG.necu),
  ]),

  tableRule('SR_FUTUR', 'grammar', [
    ...dual(`\\b(${VERB})ti? (${CLITIC})\\b`, '$1$2', MSG.futur),
  ]),

  tableRule('SR_PISANJE', 'spelling', duals([
    ['\\bustvari\\b', 'u stvari', MSG.split],
    ['\\bnaprim(e|je)r\\b', 'na prim$1r', MSG.split],
    ['\\bbezveze\\b', 'bez veze', MSG.split],
    ['\\bnebi(h|smo|ste)?\\b', (m, t) => t('ne bi') + (m[1] || ''), MSG.split],
    ['\\b(sa|preda|za|nada|poda)mnom\\b', '$1 mnom', MSG.split],
    ['\\bza uv(e|ije)k\\b', 'zauv$1k', MSG.join],
    ['\\bodprilike\\b', 'otprilike', MSG.spell],
    ['\\bpret(sedni|sjedni|stav)(\\p{L}*)', 'pred$1$2', MSG.spell],
    ['\\bsumlj(\\p{L}+)', 'sumnj$1', MSG.spell],
    ['\\borginal(\\p{L}*)', 'original$1', MSG.spell],
    ['\\bod(j?)elenj(\\p{L}+)', 'od$1eljenj$2', MSG.spell],
    ['\\bnaj(ač|asnij|ednostavnij|eftinij)(\\p{L}+)', 'najj$1$2', MSG.spell],
    ['\\b[Ss]vo\\b', 'sve', MSG.svo, 'gu'],
    ['(?<!\\bsa? )\\bobzirom (na|da)\\b', 's obzirom $1', MSG.obzirom],
  ])),

  tableRule('SR_C_CH', 'spelling', duals([
    ['\\bnoč(i|u|ima|as|na|ni|no|ne)?\\b', (m, t) => t('noć') + (m[1] || ''), MSG.ch],
    ['\\bveč\\b', 'već', MSG.ch],
    ['\\bsreč(\\p{L}+)', 'sreć$1', MSG.ch],
    ['\\bčerk(a|e|i|u|o|om|ama|ica|ice|icu|ici)\\b', 'ćerk$1', MSG.ch],
    ['\\bpomoč(i|u|nik|nika|niku|nici|nica|nice)?\\b', (m, t) => t('pomoć') + (m[1] || ''), MSG.ch],
    ['\\bobeča(\\p{L}+)', 'obeća$1', MSG.ch],
    ['\\bmoguč(\\p{L}+)', 'moguć$1', MSG.ch],
    ['\\bbuduč(\\p{L}+)', 'buduć$1', MSG.ch],
    ['\\bvruč(\\p{L}+)', 'vruć$1', MSG.ch],
    ['\\bsl(j?)edeč(\\p{L}+)', 'sl$1edeć$2', MSG.ch],
    ['\\b(ho|ne)č(u|eš|e|emo|ete)\\b', '$1ć$2', MSG.ch],
    ['\\b(i|na|do|oti|iza)či\\b', '$1ći', MSG.ch],
  ])),

  tableRule('SR_BIH', 'grammar', duals([
    ['\\b(ja) bi\\b(?! (?:trebalo|valjalo|moralo)\\b)', (m, t) => `${m[1]} ${t('bih')}`, MSG.bih],
    // „mi” на почетку реченице или после запете је заменица (енклитика „ми” ту не може стајати)
    ['(?<=(?:^|[.!?…,;:\\n])\\s*)(mi) bi\\b(?! (?:trebalo|valjalo|moralo)\\b)', (m, t) => `${m[1]} ${t('bismo')}`, MSG.bih, 'gimu'],
    ['\\b(vi) bi\\b(?! (?:trebalo|valjalo|moralo)\\b)', (m, t) => `${m[1]} ${t('biste')}`, MSG.bih],
    ['\\bbi (smo|ste)\\b', 'bi$1', MSG.bih],
  ])),

  tableRule('SR_SREDSTVO', 'grammar', duals([
    ['\\b(idem|ideš|ide|idemo|idete|idu|putujem|putuješ|putuje|putujemo|putujete|putuju|došao|došla|došli|stigao|stigla|stigli|išao|išla|išli|putovao|putovala|putovali|ići|putovati|doći|stići) sa (autobusom|vozom|avionom|kolima|autom|automobilom|biciklom|tramvajem|taksijem|brodom|metroom|trolejbusom)\\b', '$1 $2', MSG.instr],
    ['\\b(pišem|pišeš|piše|pišemo|pišu|pisao|pisala|pisali|pisati) sa (olovkom|hemijskom|perom|kredom|flomasterom)\\b', '$1 $2', MSG.instr],
  ])),

  rule('SR_ZAREZ_ALI', 'punctuation', (ctx) => {
    scan(ctx, /(?<!\p{L})(\p{L}{1,64})( {1,8})(ali|али)(?= {1,8}\p{L})/gu, (m) => {
      if (/^(?:i|a|pa|no|ili|ali|te|ni|и|а|па|но|или|али|те|ни)$/iu.test(m[1])) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}, ${m[3]}`], msg: MSG.comma };
    });
  }),

  rule('SR_MESECI_DANI', 'grammar', (ctx) => {
    const lower = (m, g) => ({ offset: m.index + m[0].length - m[g].length, length: m[g].length, rep: [m[g].toLowerCase()], msg: MSG.month, autofix: true });
    scan(ctx, new RegExp(`(?<![\\d.,])\\d{1,2}\\.? (${capAlt([...MONTH_NOM, ...MONTH_GEN])})\\b`, 'gu'), (m) => lower(m, 1));
    scan(ctx, new RegExp(`\\b[UuУу] (${capAlt(MONTH_LOC)})\\b`, 'gu'), (m) => lower(m, 1));
    scan(ctx, new RegExp(`\\b(?:${altBoth(['u', 'U', 'svakog', 'svake', 'prošlog', 'prošle', 'sledećeg', 'sledeće', 'idućeg', 'iduće'])}) (${capAlt(DAY_FORMS)})\\b`, 'gu'), (m) => lower(m, 1));
  }),

  rule('SR_REDNI_BROJ', 'punctuation', (ctx) => {
    scan(ctx, new RegExp(`(?<![\\d.,:/\\-])(\\d{1,2}) (?:${altBoth(MONTH_GEN)})\\b`, 'giu'), (m) => ({ offset: m.index, length: m[1].length, rep: [`${m[1]}.`], msg: MSG.ordinal, autofix: true }));
    scan(ctx, new RegExp(`(?<![\\d.,:/\\-])(1\\d{3}|20\\d{2}) (?:${altBoth(['godine', 'godini', 'godinu'])})\\b`, 'giu'), (m) => ({ offset: m.index, length: m[1].length, rep: [`${m[1]}.`], msg: MSG.ordinal }));
  }),

  rule('SR_CRTA_OPSEG', 'typography', (ctx) => {
    scan(ctx, /(?<![\d\-–./])(1\d{3}|20\d{2})-(1\d{3}|20\d{2})(?![\d\-–/]|\.\d)/g, (m) => {
      if (ctx.protectedAt(m.index) || Number(m[2]) <= Number(m[1])) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}–${m[2]}`], msg: MSG.dash };
    });
  }),

  rule('SR_NAVODNICI', 'style', (ctx) => {
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"' && !ctx.protectedAt(i)) idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    idx.forEach((o, k) => ctx.add({ offset: o, length: 1, rep: [k % 2 ? '”' : '„'], msg: MSG.quotes }));
  }),

  tableRule('SR_PLEONAZAM', 'style', duals([
    ['\\bčak štaviše\\b', 'štaviše', MSG.pleo],
    ['\\b(?:no|ali) međutim\\b', 'međutim', MSG.pleo],
    ['\\boko (desetak|petnaestak|dvadesetak|tridesetak|stotinak)\\b', '$1', MSG.pleo],
    ['\\bčesto puta\\b', 'često', MSG.pleo],
    ['\\bpo prvi put\\b', 'prvi put', MSG.pleo],
    ['\\bnajoptimaln(iji|ija|ije|iju|ijeg|ijem|ijih|ijim|ijoj)\\b', optimal, MSG.pleo],
    ['\\b(siđi|sići|silazi|silazim|sišao|sišla|sišli) dole\\b', '$1', MSG.pleo],
    ['\\b(popni se|popeti se|penje se|popeo se|popela se|popeli se) gore\\b', '$1', MSG.pleo],
  ])),

  rule('SR_MESANO_PISMO', 'spelling', (ctx) => {
    for (const w of ctx.words) {
      if (!IS_CYR.test(w.text) || !IS_LAT.test(w.text)) continue;
      let pos = w.start;
      for (const part of w.text.split(/(['’ʼ-])/)) {
        const fixed = fixMixedScript(part);
        if (fixed && fixed !== part) ctx.add({ offset: pos, length: part.length, rep: [fixed], msg: MSG.mixed, autofix: true });
        pos += part.length;
      }
    }
  }),
];
