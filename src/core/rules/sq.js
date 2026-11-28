// Rregulla për gjuhën shqipe, të hartuara në mënyrë origjinale për ERATA (clean-room).
// Norma: «Drejtshkrimi i gjuhës shqipe» (1973), «Rregullat e pikësimit në gjuhën shqipe» dhe
// «Fjalori i gjuhës së sotme shqipe». Shënohen vetëm trajta që janë të gabuara pavarësisht nga konteksti;
// thonjëzat, viza në intervale dhe presja para «sepse/që» nuk kontrollohen (praktika e botimeve luhatet).
import { M, rule, scan, tableRule } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const sqPack = {
  abbr: L('p.sh etj dr prof z znj zj nr fq vëll art tel d.m.th shek bot red krah'),
  repeatOk: L('të shumë po jo e më'),
};

const MONTHS = 'janar shkurt mars prill maj qershor korrik gusht shtator tetor nëntor dhjetor'.split(' ');
const DAYS = 'hënë hënën martë martën mërkurë mërkurën enjte enjten premte premten shtunë shtunën diel dielën'.split(' ');
const cap = (w) => w[0].toUpperCase() + w.slice(1);
const capAlt = (list) => list.map(cap).join('|');

const MSG = {
  diac: M('Lipsesc literele „ë” / „ç”', 'The letters “ë” / “ç” are missing', { sq: 'Mungojnë shkronjat «ë» / «ç»' }),
  nasal: M('Se scrie cu „e”, nu cu „ë”, înaintea consoanei nazale', 'Spelled with “e”, not “ë”, before the nasal consonant', { sq: 'Shkruhet me «e», jo me «ë», para bashkëtingëllores hundore' }),
  split: M('Se scrie în cuvinte separate', 'Written as separate words', { sq: 'Shkruhet ndaras' }),
  join: M('Se scrie într-un cuvânt', 'Written as one word', { sq: 'Shkruhet njësh' }),
  spell: M('Formă greșită; scrierea normată este alta', 'Incorrect form; the standard spelling differs', { sq: 'Trajtë e gabuar; drejtshkrimi kërkon trajtë tjetër' }),
  apoMiss: M('Lipsește apostroful', 'The apostrophe is missing', { sq: 'Mungon apostrofi' }),
  apoExtra: M('Aici nu se pune apostrof', 'No apostrophe here', { sq: 'Këtu nuk vihet apostrof' }),
  cedilla: M('Se scrie „ç’”, nu „c’”', 'Written “ç’”, not “c’”', { sq: 'Shkruhet «ç’», jo «c’»' }),
  comma: (w) => M(`Se pune virgulă înainte de „${w}”`, `A comma is needed before “${w}”`, { sq: `Para «${w}» vihet presje` }),
  month: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { sq: 'Emrat e muajve dhe të ditëve shkruhen me shkronjë të vogël' }),
  agree: M('Verbul nu se acordă cu subiectul', 'The verb does not agree with the subject', { sq: 'Folja nuk përshtatet me kryefjalën' }),
  pleo: M('Pleonasm: un cuvânt este de prisos', 'Pleonasm: one word is redundant', { sq: 'Pleonazëm: një fjalë është e tepërt' }),
};

// „Unë është…”, „Ne jam…”: doar la început de propoziție (în interior, „për ne është” este corect).
const START = '(?<=(?:^|[.!?…\\n])\\s*)';
const JAM = { je: 'jam', është: 'jam', jemi: 'jam', jeni: 'jam', janë: 'jam', ke: 'kam', ka: 'kam', kemi: 'kam', keni: 'kam', kanë: 'kam' };
const JEMI = { jam: 'jemi', je: 'jemi', është: 'jemi', jeni: 'jemi', janë: 'jemi', kam: 'kemi', ke: 'kemi', keni: 'kemi', kanë: 'kemi' };
const NOT_TIME = '(?! (?:kohë|vite|ditë|muaj|javë|orë)\\b)';

export const sqRules = [
  // Vetëm trajta që pa «ë/ç» nuk janë fjalë të shqipes («qe», «me», «te», «se» mbeten të paprekura).
  tableRule('SQ_DIAKRITIKE', 'spelling', [
    [/\b(?:eshte|eshtë|ështe)\b/giu, 'është', MSG.diac],
    [/\bnje\b/giu, 'një', MSG.diac],
    [/\bshume\b/giu, 'shumë', MSG.diac],
    [/\b(?:cfare|cfarë|çfare)\b/giu, 'çfarë', MSG.diac],
    [/\bdicka\b/giu, 'diçka', MSG.diac],
    [/\bgjithcka\b/giu, 'gjithçka', MSG.diac],
    [/\bcdo\b/giu, 'çdo', MSG.diac],
    [/\b(?:atehere|atëhere|ateherë)\b/giu, 'atëherë', MSG.diac],
    [/\bkeshtu\b/giu, 'kështu', MSG.diac],
    [/\b(?:kete|ketë|këte)\b/giu, 'këtë', MSG.diac],
    [/\bketo\b/giu, 'këto', MSG.diac],
    [/\bketu\b/giu, 'këtu', MSG.diac],
    [/\bgjate\b/giu, 'gjatë', MSG.diac],
    [/\bndersa\b/giu, 'ndërsa', MSG.diac],
    [/\bnese\b/giu, 'nëse', MSG.diac],
    [/\b(?:pershendetje|përshendetje|pershëndetje)\b/giu, 'përshëndetje', MSG.diac],
    // doar cu literă mică („Jane”, „Per” pot fi nume proprii străine)
    [/\bjane\b/gu, 'janë', MSG.diac],
    [/\bkane\b/gu, 'kanë', MSG.diac],
    [/\bune\b/gu, 'unë', MSG.diac],
    [/\bgje\b/gu, 'gjë', MSG.diac],
    [/\bmire\b/gu, 'mirë', MSG.diac],
    [/\bper\b(?! (?:capita|se|cent)\b)/gu, 'për', MSG.diac],
  ]),

  tableRule('SQ_E_NAZALE', 'spelling', [
    [/\bvënd(\p{L}*)/giu, 'vend$1', MSG.nasal],
    [/\bmëndj(\p{L}+)/giu, 'mendj$1', MSG.nasal],
    [/\bqëndër\b/giu, 'qendër', MSG.nasal],
    // „qëndroj”, „qëndrim” (verbul) sunt corecte: doar formele substantivului și ale adjectivului „qendror”
    [/\bqëndr(a|ës|ën|at|ave|or|ore|orë)\b/giu, 'qendr$1', MSG.nasal],
    [/\bzëm(ër|r)(\p{L}*)/giu, 'zem$1$2', MSG.nasal],
    [/\bbrënd(\p{L}+)/giu, 'brend$1', MSG.nasal],
    [/\bpërmënd(\p{L}*)/giu, 'përmend$1', MSG.nasal],
  ]),

  tableRule('SQ_BASHKE_NDARAS', 'spelling', [
    [/\bjulutem\b/giu, 'ju lutem', MSG.split],
    [/\bpërshembull\b/giu, 'për shembull', MSG.split],
    [/\bpërshkak\b/giu, 'për shkak', MSG.split],
    [/\b(?:nëqoftëse|në qoftëse|nëqoftë se)\b/giu, 'në qoftë se', MSG.split],
    [/\bkështuqë\b/giu, 'kështu që', MSG.split],
    [/\bsë(bashku|pari|fundi|paku)\b/giu, 'së $1', MSG.split],
    [/\bmirësevini\b/giu, 'mirë se vini', MSG.split],
    [/\bdo me thënë\b/giu, 'domethënë', MSG.join],
    [/\bgjith ashtu\b/giu, 'gjithashtu', MSG.join],
    [/\b(?:megjith atë|me gjithatë)\b/giu, 'megjithatë', MSG.join],
    [/\b(?:meqenë se|me qenë se)\b/giu, 'meqenëse', MSG.join],
    // salutul, la început de propoziție („ishte e mirë dita” rămâne corect)
    [/\bMirë (dita|mbrëma|mëngjes)\b/gu, 'Mirë$1', MSG.join],
  ]),

  tableRule('SQ_GABIME', 'spelling', [
    [/\begzist(\p{L}+)/giu, 'ekzist$1', MSG.spell],
    [/\bkorigj(\p{L}+)/giu, 'korrigj$1', MSG.spell],
    [/\bproçes(\p{L}*)/giu, 'proces$1', MSG.spell],
    [/\bproçedur(\p{L}+)/giu, 'procedur$1', MSG.spell],
    [/\bçertifik(\p{L}+)/giu, 'certifik$1', MSG.spell],
    [/\bkonçert(\p{L}*)/giu, 'koncert$1', MSG.spell],
    [/\bkomfirm(\p{L}+)/giu, 'konfirm$1', MSG.spell],
    [/\bamballazh(\p{L}*)/giu, 'ambalazh$1', MSG.spell],
    [/\bsejcil(\p{L}+)/giu, 'secil$1', MSG.spell],
    [/\bshqip[ëe]tar(\p{L}*)/giu, 'shqiptar$1', MSG.spell],
    [/\bma(?:rë?|rr)dh[ëe]ni(\p{L}+)/giu, 'marrëdhëni$1', MSG.spell],
    [/\bmeqënëse\b/giu, 'meqenëse', MSG.spell],
    [/\bfalem(?:n|i)derit\b/giu, 'faleminderit', MSG.spell],
    [/\bdakort\b/giu, 'dakord', MSG.spell],
    [/\baresy(\p{L}+)/giu, 'arsy$1', MSG.spell],
    [/\bsygjer(\p{L}+)/giu, 'sugjer$1', MSG.spell],
    [/\binxhinjer(\p{L}*)/giu, 'inxhinier$1', MSG.spell],
    [/\bspjeg(\p{L}+)/giu, 'shpjeg$1', MSG.spell],
    [/\brradh(\p{L}+)/giu, 'radh$1', MSG.spell],
    [/\bkarige(\p{L}*)/giu, 'karrige$1', MSG.spell],
  ]),

  tableRule('SQ_APOSTROF', 'spelling', [
    // fără „i”: siglele cu majuscule (SKA, SDI, TIA) nu sunt atinse
    [/\b[Ss](ka|kam|ke|kemi|keni|kanë|është|di|dua|mund|jam|jemi|jeni|janë|bën|duhet)\b/gu, (m) => `s'${m[1]}`, MSG.apoMiss],
    [/\b[Tt](ia|ju)\b/gu, (m) => `t'${m[1]}`, MSG.apoMiss],
    [/\b[cç](kemi|është|thua|bën)\b/giu, (m) => `ç'${m[1]}`, MSG.apoMiss],
    [/\b([tm])['’]a\b/giu, '$1a', MSG.apoExtra],
    [/\bç['’](do|farë)\b/giu, 'ç$1', MSG.apoExtra],
    [/\bc(['’])(?=\p{L})/giu, (m) => `ç${m[1]}`, MSG.cedilla],
  ]),

  rule('SQ_PRESJE_POR', 'punctuation', (ctx) => {
    scan(ctx, /(?<!\p{L})(\p{L}{1,64})( {1,8})(por|mirëpo)(?= {1,8}\p{L})/gu, (m) => {
      if (/^(?:dhe|e|edhe|por|po|ose|a)$/iu.test(m[1])) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}, ${m[3]}`], msg: MSG.comma(m[3]) };
    });
  }),

  rule('SQ_MUAJT_DITET', 'grammar', (ctx) => {
    const lower = (m) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [m[1].toLowerCase()], msg: MSG.month, autofix: true });
    // trajta e pashquar pas numrit është datë; festat («28 Nëntori», «1 Maji») kanë trajtë të shquar dhe nuk preken
    scan(ctx, new RegExp(`(?<![\\d.,])\\d{1,2} (${capAlt(MONTHS)})\\b`, 'gu'), lower);
    scan(ctx, new RegExp(`\\bmuaji[nt]? (${capAlt(MONTHS)})\\b`, 'giu'), (m) => (m[1][0] === m[1][0].toLowerCase() ? null : lower(m)));
    scan(ctx, new RegExp(`\\bnë (${capAlt(MONTHS.filter((x) => x !== 'mars'))})\\b`, 'gu'), lower);
    scan(ctx, new RegExp(`\\b(?:e|të) (${capAlt(DAYS)})\\b`, 'gu'), lower);
  }),

  rule('SQ_PERSHTATJE', 'grammar', (ctx) => {
    const verb = (m, to) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [to], msg: MSG.agree });
    scan(ctx, new RegExp(`${START}Unë (je|është|jemi|jeni|janë|ke|ka|kemi|keni|kanë)\\b${NOT_TIME}`, 'gmu'), (m) => verb(m, JAM[m[1]]));
    scan(ctx, new RegExp(`${START}Ne (jam|je|është|jeni|janë|kam|ke|keni|kanë)\\b`, 'gmu'), (m) => verb(m, JEMI[m[1]]));
    scan(ctx, new RegExp(`${START}At[ao] (është)\\b`, 'gmu'), (m) => verb(m, 'janë'));
    scan(ctx, new RegExp(`${START}A(?:i|jo) (janë)\\b`, 'gmu'), (m) => verb(m, 'është'));
  }),

  tableRule('SQ_PLEONAZMA', 'style', [
    [/\brreth afërsisht\b/giu, 'rreth', MSG.pleo],
    [/\bmë optimal(\p{L}*)/giu, 'optimal$1', MSG.pleo],
    [/\b(përsëris|përsërit|përsëriti|përsërisim|përsërisin|përsëritën) (?:sërish|përsëri|prapë)\b/giu, '$1', MSG.pleo],
    [/\b(zbres|zbret|zbriti|zbritëm|zbritën|zbrit) poshtë\b/giu, '$1', MSG.pleo],
    [/\b(ngjitem|ngjitet|ngjiten|u ngjit|u ngjitën) lart\b/giu, '$1', MSG.pleo],
  ]),
];
