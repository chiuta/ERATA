// Pravila za hrvatski jezik, napisana izvorno za ERATA (clean-room).
// Norma: Hrvatski pravopis Instituta za hrvatski jezik i jezikoslovlje (2013.) i suvremene normativne gramatike.
// Gdje se hrvatski pravopisi razilaze (neću / ne ću, pogreška / pogrješka, zadaci / zadatci, ustvari / u stvari),
// pravilo se ne primjenjuje: bilježe se samo oblici koji su pogrešni u svim normativnim priručnicima.
import { M, rule, scan, tableRule } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const hrPack = {
  abbr: L('dr mr prof g gđa gđica npr tj itd sl str br ul god tzv tel sv čl st dipl ing mag sc'),
  repeatOk: L('sam je da ne to tako jako vrlo'),
};

const CLITIC = 'ću|ćeš|će|ćemo|ćete';
// Osnove čestih glagola na -ti (infinitiv = osnova + „ti”).
const VERB = 'bi|ima|zna|radi|pisa|čita|gleda|mora|htje|vidje|volje|misli|govori|čeka|priča|igra|uči|kupi|napravi|učini|da';
// Srastao futur („radiću”) ne bilježi se za osnove čiji je oblik ujedno pridjev ili imenica (biću, pisaću, igraću, čitaću).
const VERB_MERGED = 'ima|zna|radi|gleda|mora|htje|vidje|volje|misli|govori|čeka|priča|kupi|napravi|učini';

const MONTH_NOM = 'siječanj veljača ožujak travanj svibanj lipanj srpanj kolovoz rujan listopad studeni prosinac'.split(' ');
const MONTH_GEN = 'siječnja veljače ožujka travnja svibnja lipnja srpnja kolovoza rujna listopada studenoga studenog prosinca'.split(' ');
const MONTH_LOC = 'siječnju veljači ožujku travnju svibnju lipnju srpnju kolovozu rujnu listopadu studenome studenom prosincu'.split(' ');
const DAY_FORMS = 'ponedjeljak ponedjeljka utorak utorka srijedu srijede četvrtak četvrtka petak subotu subote nedjelju nedjelje'.split(' ');
const cap = (w) => w[0].toUpperCase() + w.slice(1);
const capAlt = (list) => list.map(cap).join('|');

const MSG = {
  neg: M('Negația „ne” se scrie separat de verb', 'The negation “ne” is written separately from the verb', { hr: 'Niječnica „ne” piše se odvojeno od glagola' }),
  join: M('Se scrie într-un cuvânt', 'Written as one word', { hr: 'Piše se sastavljeno' }),
  split: M('Se scrie în două cuvinte', 'Written as two words', { hr: 'Piše se rastavljeno' }),
  futur: M('Viitorul I: „radit ću” (infinitiv fără -i + enclitică)', 'Future I: “radit ću” (infinitive without -i + clitic)', { hr: 'Futur I. piše se „radit ću” (krnji infinitiv + enklitika)' }),
  spell: M('Formă greșită; scrierea normată este alta', 'Incorrect form; the standard spelling differs', { hr: 'Nepravilan oblik; pravopis propisuje drukčije pisanje' }),
  obzirom: M('Se spune „s obzirom na”', 'The phrase is “s obzirom na”', { hr: 'Pravilno je „s obzirom na”' }),
  ch: M('Aici se scrie „ć”, nu „č”', 'This word is spelled with “ć”, not “č”', { hr: 'Ovdje se piše „ć”, a ne „č”' }),
  ije: M('Alternanța ije/je: formă greșită', 'ije/je alternation: incorrect form', { hr: 'Pogrešno pisanje odraza jata (ije/je)' }),
  bih: M('Condițional: „ja bih”, „mi bismo”, „vi biste”', 'Conditional: “ja bih”, “mi bismo”, “vi biste”', { hr: 'Kondicional: „ja bih”, „mi bismo”, „vi biste”' }),
  sa: M('Înainte de s, z, š, ž și de „mnom” se folosește „sa”', 'Use “sa” before s, z, š, ž and before “mnom”', { hr: 'Ispred s, z, š, ž i ispred „mnom” piše se „sa”' }),
  ka: M('Înainte de k și g se folosește „ka”', 'Use “ka” before k and g', { hr: 'Ispred k i g piše se „ka”' }),
  s: M('Înaintea unei vocale se preferă „s”', 'Before a vowel the standard form is “s”', { hr: 'Ispred samoglasnika piše se „s”, a ne „sa”' }),
  comma: M('Se pune virgulă înainte de „ali”', 'A comma is needed before “ali”', { hr: 'Ispred „ali” piše se zarez' }),
  month: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { hr: 'Nazivi mjeseci i dana pišu se malim početnim slovom' }),
  ordinal: M('Numeralul ordinal scris cu cifre primește punct', 'An ordinal written in digits takes a full stop', { hr: 'Iza rednoga broja pisanoga brojkom stavlja se točka' }),
  quotes: M('Ghilimelele croate sunt „…” (sau »…«)', 'Croatian quotation marks are „…” (or »…«)', { hr: 'Hrvatski su navodnici „…” (ili »…«)' }),
  pleo: M('Pleonasm: un cuvânt este de prisos', 'Pleonasm: one word is redundant', { hr: 'Pleonazam: jedna je riječ suvišna' }),
};

const OPT = { iji: 'i', ija: 'a', ije: 'o', iju: 'u', ijeg: 'og', ijem: 'om', ijih: 'ih', ijim: 'im', ijoj: 'oj' };
const opt = (s) => s || '';

export const hrRules = [
  tableRule('HR_NEGACIJA', 'spelling', [
    [/\bne(znam|znaš|zna|znamo|znate|znaju|mogu|možeš|može|možemo|možete|volim|voliš|želim|želiš|želi|smijem|smiješ|smije|treba|mora|moram|vidim|vidiš|razumijem)\b/giu, 'ne $1', MSG.neg],
    [/\bne (mojte|mojmo)\b/giu, 'ne$1', MSG.join],
  ]),

  tableRule('HR_FUTUR', 'grammar', [
    [new RegExp(`\\b(${VERB})ti (${CLITIC})\\b`, 'giu'), '$1t $2', MSG.futur],
    [new RegExp(`\\b(${VERB_MERGED})(ću|ćeš|ćemo|ćete)\\b`, 'giu'), '$1t $2', MSG.futur],
    [/\bbi(ćeš|ćemo|ćete)\b/giu, 'bit $1', MSG.futur],
  ]),

  tableRule('HR_PISANJE', 'spelling', [
    [/\bnebi(h|smo|ste)?\b/giu, (m) => `ne bi${opt(m[1])}`, MSG.split],
    [/\b(sa|preda|za|nada|poda)mnom\b/giu, '$1 mnom', MSG.split],
    [/\bza uvijek\b/giu, 'zauvijek', MSG.join],
    [/\bodprilike\b/giu, 'otprilike', MSG.spell],
    [/\bpret(sjedni|stav)(\p{L}*)/giu, 'pred$1$2', MSG.spell],
    [/\bsumlj(\p{L}+)/giu, 'sumnj$1', MSG.spell],
    [/\borginal(\p{L}*)/giu, 'original$1', MSG.spell],
    [/\bnaj(ač|asnij|ednostavnij|eftinij)(\p{L}+)/giu, 'najj$1$2', MSG.spell],
    [/\bvjerovatn(\p{L}+)/giu, 'vjerojatn$1', MSG.spell],
    [/(?<!\bsa? )\bobzirom (na|da)\b/giu, 's obzirom $1', MSG.obzirom],
  ]),

  tableRule('HR_C_CH', 'spelling', [
    [/\bnoč(i|u|ima|as|na|ni|no|ne)?\b/giu, (m) => `noć${opt(m[1])}`, MSG.ch],
    [/\bveč\b/giu, 'već', MSG.ch],
    [/\bsreč(\p{L}+)/giu, 'sreć$1', MSG.ch],
    [/\bpomoč(i|u|nik|nika|niku|nici|nica|nice)?\b/giu, (m) => `pomoć${opt(m[1])}`, MSG.ch],
    [/\bobeča(\p{L}+)/giu, 'obeća$1', MSG.ch],
    [/\bmoguč(\p{L}+)/giu, 'moguć$1', MSG.ch],
    [/\bbuduč(\p{L}+)/giu, 'buduć$1', MSG.ch],
    [/\bvruč(\p{L}+)/giu, 'vruć$1', MSG.ch],
    [/\bsljedeč(\p{L}+)/giu, 'sljedeć$1', MSG.ch],
    [/\btisuč(\p{L}+)/giu, 'tisuć$1', MSG.ch],
    [/\b(u?)opče(nito)?\b/giu, (m) => `${m[1]}opće${opt(m[2])}`, MSG.ch],
    [/\b(ho|ne)č(u|eš|e|emo|ete)\b/giu, '$1ć$2', MSG.ch],
    [/\b(i|na|do|oti|iza)či\b/giu, '$1ći', MSG.ch],
  ]),

  // Samo oblici koji ne postoje ni u jednom drugom značenju (npr. „svjetovi”, „cjenik”, „rječnik”, „djelo” ostaju netaknuti).
  tableRule('HR_IJE_JE', 'spelling', [
    [/\buvjek\b/giu, 'uvijek', MSG.ije],
    [/\bljep(o|a|i|e|u|og|om|ih|im|oj)?\b/giu, (m) => `lijep${opt(m[1])}`, MSG.ije],
    [/\bmljek(o|a|u|om)\b/giu, 'mlijek$1', MSG.ije],
    [/\bdjete\b/giu, 'dijete', MSG.ije],
    [/\bvrjeme\b/giu, 'vrijeme', MSG.ije],
    [/\bsvjet(a|u|om)?\b/giu, (m) => `svijet${opt(m[1])}`, MSG.ije],
    [/\bcjen(a|e|i|u|om|ama)\b/giu, 'cijen$1', MSG.ije],
    [/\brječ(i|ju|ima)?\b/giu, (m) => `riječ${opt(m[1])}`, MSG.ije],
    [/\bdjelov(i|a|e|ima)\b/giu, 'dijelov$1', MSG.ije],
    [/\bbjel(o|a|i|e|u|og|om|ih|im|oj)\b/giu, 'bijel$1', MSG.ije],
    [/\bljek(a|u|om|ovi|ova|ove|ovima)?\b/giu, (m) => `lijek${opt(m[1])}`, MSG.ije],
    [/\btjel(o|a|u|om)\b/giu, 'tijel$1', MSG.ije],
    [/\bvjek(a|u|om)?\b/giu, (m) => `vijek${opt(m[1])}`, MSG.ije],
    [/\bsmjeh(a|u|om)?\b/giu, (m) => `smijeh${opt(m[1])}`, MSG.ije],
    [/\bsnjeg(a|u|om)?\b/giu, (m) => `snijeg${opt(m[1])}`, MSG.ije],
    [/\bprimjeni(ti|o|la|li)\b/giu, 'primijeni$1', MSG.ije],
    [/\b(uv|sav)ijet(\p{L}*)/giu, '$1jet$2', MSG.ije],
    // „zahtijevati” (glagol) este corect; doar substantivul („zahtijev”, „zahtijevima”) greșește — formele în -a sunt ambigue (glagol) și nu se ating
    [/\bzahtijev(i|ima|om|u)?\b/giu, (m) => `zahtjev${m[1] || ''}`, MSG.ije],
    [/\b(m|p)ijes(to|ta|tu|tom|ec|eca|ecu|ma|me|mu|mom)\b/giu, '$1jes$2', MSG.ije],
    [/\bdijec(a|e|i|u|o|om)\b/giu, 'djec$1', MSG.ije],
    [/\bposlijednj(\p{L}+)/giu, 'posljednj$1', MSG.ije],
  ]),

  tableRule('HR_BIH', 'grammar', [
    [/\b(ja) bi\b(?! (?:trebalo|valjalo|moralo)\b)/giu, '$1 bih', MSG.bih],
    // „mi” na početku rečenice ili iza zareza zamjenica je (zanaglasnica „mi” ondje ne može stajati)
    [/(?<=(?:^|[.!?…,;:\n])\s*)(mi) bi\b(?! (?:trebalo|valjalo|moralo)\b)/gimu, '$1 bismo', MSG.bih],
    [/\b(vi) bi\b(?! (?:trebalo|valjalo|moralo)\b)/giu, '$1 biste', MSG.bih],
    [/\bbi (smo|ste)\b/giu, 'bi$1', MSG.bih],
  ]),

  rule('HR_S_SA', 'grammar', (ctx) => {
    const one = (m, repl, msg, cat) => ({ offset: m.index, length: m[1].length, rep: [m[1] === m[1].toUpperCase() ? repl[0].toUpperCase() + repl.slice(1) : repl], msg, cat });
    // veliko „S”/„K” samo na početku rečenice (inače može biti oznaka: „vitamin K”, „klasa S”)
    scan(ctx, /(?<![\p{L}\p{N}'’\-.])(s) (?=[szšžSZŠŽ]\p{L}|mnom\b)/gu, (m) => one(m, 'sa', MSG.sa));
    scan(ctx, /(?<=(?:^|[.!?…\n])\s*)(S) (?=[szšžSZŠŽ]\p{L}|mnom\b)/gmu, (m) => one(m, 'sa', MSG.sa));
    scan(ctx, /(?<![\p{L}\p{N}'’\-.]|\d )(k) (?=[kgKG]\p{Ll})/gu, (m) => one(m, 'ka', MSG.ka));
    scan(ctx, /(?<=(?:^|[.!?…\n])\s*)(K) (?=[kgKG]\p{Ll})/gmu, (m) => one(m, 'ka', MSG.ka));
    scan(ctx, /(?<![\p{L}\p{N}'’\-.])(sa) (?=[aeiou]\p{Ll})/gu, (m) => one(m, 's', MSG.s, 'style'));
    scan(ctx, /(?<![\p{L}\p{N}'’\-.])(Sa) (?=[aeiou]\p{Ll})/gu, (m) => ({ offset: m.index, length: 2, rep: ['S'], msg: MSG.s, cat: 'style' }));
  }),

  rule('HR_ZAREZ_ALI', 'punctuation', (ctx) => {
    scan(ctx, /(?<!\p{L})(\p{L}{1,64})( {1,8})(ali)(?= {1,8}\p{L})/gu, (m) => {
      if (/^(?:i|a|pa|no|ili|ali|te|ni)$/iu.test(m[1])) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}, ${m[3]}`], msg: MSG.comma };
    });
  }),

  rule('HR_MJESECI_DANI', 'grammar', (ctx) => {
    const lower = (m) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [m[1].toLowerCase()], msg: MSG.month, autofix: true });
    scan(ctx, new RegExp(`(?<![\\d.,])\\d{1,2}\\.? (${capAlt([...MONTH_NOM, ...MONTH_GEN])})\\b`, 'gu'), lower);
    scan(ctx, new RegExp(`\\b[Uu] (${capAlt(MONTH_LOC)})\\b`, 'gu'), lower);
    scan(ctx, new RegExp(`\\b(?:u|U|svakog|svake|prošlog|prošle|sljedećeg|sljedeće|idućeg|iduće) (${capAlt(DAY_FORMS)})\\b`, 'gu'), lower);
  }),

  rule('HR_REDNI_BROJ', 'punctuation', (ctx) => {
    scan(ctx, new RegExp(`(?<![\\d.,:/\\-])(\\d{1,2}) (?:${MONTH_GEN.join('|')})\\b`, 'giu'), (m) => ({ offset: m.index, length: m[1].length, rep: [`${m[1]}.`], msg: MSG.ordinal, autofix: true }));
    scan(ctx, /(?<![\d.,:/\-])(1\d{3}|20\d{2}) (?:godine|godini|godinu)\b/giu, (m) => ({ offset: m.index, length: m[1].length, rep: [`${m[1]}.`], msg: MSG.ordinal }));
  }),

  rule('HR_NAVODNICI', 'style', (ctx) => {
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"' && !ctx.protectedAt(i)) idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    idx.forEach((o, k) => ctx.add({ offset: o, length: 1, rep: k % 2 ? ['”', '«'] : ['„', '»'], msg: MSG.quotes }));
  }),

  tableRule('HR_PLEONAZAM', 'style', [
    [/\bčak štoviše\b/giu, 'štoviše', MSG.pleo],
    [/\b(?:no|ali) međutim\b/giu, 'međutim', MSG.pleo],
    [/\boko (desetak|petnaestak|dvadesetak|tridesetak|stotinjak)\b/giu, '$1', MSG.pleo],
    [/\bčesto puta\b/giu, 'često', MSG.pleo],
    [/\bpo prvi put\b/giu, 'prvi put', MSG.pleo],
    [/\bnajoptimaln(iji|ija|ije|iju|ijeg|ijem|ijih|ijim|ijoj)\b/giu, (m) => `optimaln${OPT[m[1].toLowerCase()]}`, MSG.pleo],
    [/\b(siđi|sići|silazi|silazim|sišao|sišla|sišli) dolje\b/giu, '$1', MSG.pleo],
    [/\b(popni se|popeti se|penje se|popeo se|popela se|popeli se) gore\b/giu, '$1', MSG.pleo],
  ]),
];
