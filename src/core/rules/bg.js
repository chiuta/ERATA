// Правила за български език, формулирани самостоятелно за ERATA (clean-room: без заемки от други коректори).
// Ориентир — „Официален правописен речник на българския език“ (БАН, 2012) и действащите пунктуационни правила.
// Само случаи с висока точност; пълният/краткият член се проверява единствено след предлог.
import { M, rule, scan, matchCase, tableRule, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const bgPack = {
  abbr: L(`г гр ул бул бл вх ет ап стр вж срв т хил млн млрд лв ст проф акад доц др напр фиг табл гл ч чл ал тел обл общ
    т.е т.н т.нар пр.н.е сл.н.е и.д англ бълг лат нем фр`),
  repeatOk: L('ну ой ай ха хи ох ах ех'),
};

// Латински букви двойници в кирилска дума.
const HOMO = { a: 'а', c: 'с', e: 'е', o: 'о', p: 'р', x: 'х', y: 'у', A: 'А', B: 'В', C: 'С', E: 'Е', H: 'Н', K: 'К', M: 'М', O: 'О', P: 'Р', T: 'Т', X: 'Х' };

function mixedScript(ctx, homo, msg) {
  for (const w of ctx.words) {
    if (!/[A-Za-z]/.test(w.text) || !/\p{Script=Cyrillic}/u.test(w.text)) continue;
    let pos = w.start;
    for (const part of w.text.split(/(['’ʼ-])/u)) {
      const lat = (part.match(/[A-Za-z]/g) || []).length;
      const cyr = (part.match(/\p{Script=Cyrillic}/gu) || []).length;
      if (lat && cyr >= 2 && cyr > lat && [...part].every((c) => !/[A-Za-z]/.test(c) || homo[c])) {
        ctx.add({ offset: pos, length: part.length, rep: [[...part].map((c) => homo[c] || c).join('')], msg, autofix: true });
      }
      pos += part.length;
    }
  }
}

/** Вмъкване на запетая: заменя интервала пред думата с „, “. */
const commaAt = (offset, msg) => ({ offset, length: 1, rep: [', '], msg });

const MSG = {
  mix: M('Literă latină într-un cuvânt chirilic', 'Latin letter inside a Cyrillic word', { bg: 'Латинска буква в кирилска дума' }),
  bukvi: M('Literă folosită greșit: în bulgară „ь” apare doar înainte de „о”, iar „ы, э, ё” nu există', 'Wrong letter: Bulgarian “ь” occurs only before “о”; “ы, э, ё” do not exist', { bg: 'Грешна буква: „ь“ се пише само пред „о“, а „ы, э, ё“ не са български букви' }),
  orfo: M('Scriere greșită (legat / separat / formă inexistentă)', 'Wrong spelling (joined / separate / non-existent form)', { bg: 'Правописна грешка (слято, разделно или несъществуваща форма)' }),
  ne: M('„не” se scrie separat de verb', '“не” is written separately from a verb', { bg: 'Частицата „не“ се пише отделно от глагола' }),
  nay: M('„най” se leagă cu cratimă de adjectiv sau adverb', '“най” is hyphenated with adjectives and adverbs', { bg: '„Най“ се пише с дефис пред прилагателни и наречия' }),
  chlen: M('După prepoziție se folosește articolul scurt', 'After a preposition use the short definite article', { bg: 'След предлог се пише кратък член' }),
  broyna: M('Pentru persoane, după numeral se folosește pluralul obișnuit', 'For persons use the regular plural after numerals', { bg: 'При съществителни за лица след числително се използва обикновено множествено число' }),
  me: M('Persoana I plural se termină în „-м” la conjugările I și II', 'First person plural ends in “-м” for conjugations I and II', { bg: 'Глаголите от I и II спрежение имат окончание „-м“ в 1 л. мн. ч.' }),
  che: M('Virgulă înainte de „че”', 'Comma required before “че”', { bg: 'Пред „че“ се пише запетая' }),
  no: M('Virgulă înainte de „но”', 'Comma required before “но”', { bg: 'Пред „но“ се пише запетая' }),
  mesec: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { bg: 'Месеците и дните от седмицата се пишат с малка буква' }),
  range: M('Interval: linie de pauză, nu cratimă', 'Use a dash in ranges', { bg: 'При интервал се пише тире, а не дефис' }),
  quotes: M('Stil: ghilimelele bulgărești sunt „…“', 'Style: Bulgarian uses „…“ quotation marks', { bg: 'Стил: българските кавички са „…“' }),
  pleo: M('Pleonasm', 'Pleonasm', { bg: 'Плеоназъм (излишно повторение на смисъл)' }),
};

const NE_VERBS = 'знам|знаеш|знае|знаем|знаете|знаят|мога|можеш|може|можем|можете|могат|искам|искаш|иска|искаме|искате|искат|трябва|съм|сме|сте|бях|беше|бяха|бих|мисля|вярвам|разбирам|харесвам|обичам|помня|виждам';
const PREP = 'в|във|на|с|със|от|до|за|при|към|под|над|пред|зад|през|след|без|между|срещу|около|върху|покрай|според|чрез|у';
const NOT_ARTICLE = /(?:път|свят|цвят)$|^(?:лакът|нокът|занаят|необят)$/iu;
const PERSONS = { ученика: 'ученици', студента: 'студенти', лекаря: 'лекари', полицая: 'полицаи', министъра: 'министри', депутата: 'депутати', войника: 'войници', работника: 'работници', играча: 'играчи', футболиста: 'футболисти', учителя: 'учители', служителя: 'служители', шофьора: 'шофьори', пътника: 'пътници', участника: 'участници', състезателя: 'състезатели', приятеля: 'приятели' };
const ME = 'прав|ход|чет|пиш|мож|зна|мисл|говор|вид|живе|работ|върв|уч|търс|нос';
const SAY = 'каза|казах|казаха|казва|казват|мисля|мислиш|мислех|знам|зная|знаеш|знаете|смятам|считам|вярвам|надявам се|радвам се|оказа се|сигурен съм|сигурна съм|ясно е|жалко|изглежда|разбрах|разбра|виждам|видях|помня|твърди|твърдят|съобщи|съобщиха|заяви|заявиха|реши|реших|чух|предполагам|обеща|написа';
const MONTH_RE = 'Януари|Февруари|Март|Април|Май|Юни|Юли|Август|Септември|Октомври|Ноември|Декември';
const MONTH_SAFE = 'Януари|Февруари|Март|Април|Юни|Септември|Октомври|Ноември|Декември';
const DAY_RE = 'Понеделника?|Вторника?|Сряда(?:та)?|Четвъртъка?|Петъка?|Събота(?:та)?|Неделя(?:та)?';
const NAY_LIST = 'добра|добри|голяма|големи|малка|малки|лоша|лоши|важна|важни|нова|нови|стара|стари|хубава|хубави|близо|далеч|далече|вече|после|напред|рядко|често';

export const bgRules = [
  rule('BG_LATIN_MIX', 'spelling', (ctx) => mixedScript(ctx, HOMO, MSG.mix)),

  rule('BG_BUKVI', 'spelling', (ctx) => {
    const hits = ctx.words.filter((w) => /ь(?!о)|[ыэё]/iu.test(w.text) && /^[\p{Script=Cyrillic}-]+$/u.test(w.text) && !/[іїєґў]/iu.test(w.text)); // cuvinte ucrainene/belaruse (Українська) nu sunt rusisme
    if (!hits.length || hits.length > 4) return; // много такива думи — вероятно цитат на друг език
    const map = { ь: 'ъ', Ь: 'Ъ', ы: 'и', Ы: 'И', э: 'е', Э: 'Е' };
    for (const w of hits) {
      const rep = /ё/iu.test(w.text) ? [] : [w.text.replace(/ь(?!о)|[ыэ]/giu, (c) => map[c])];
      ctx.add({ offset: w.start, length: w.text.length, rep, msg: MSG.bukvi });
    }
  }),

  rule('BG_ORFO', 'spelling', (ctx) => {
    const add = (re, fn) => scan(ctx, re, (m) => {
      const r = fn(m);
      return r ? { offset: m.index, length: m[0].length, rep: [].concat(r).map((x) => matchCase(m[0], x)), msg: MSG.orfo } : null;
    });
    add(/(?<=^|[,;:(—–]\s?|[.!?…]\s+)на пример(?=[,:])/giu, () => 'например');
    add(/\bдо като\b/giu, () => 'докато');
    add(/\bот както\b/giu, () => 'откакто');
    add(/\bза щото\b/giu, () => 'защото');
    add(/\bпо някога\b/giu, () => 'понякога');
    add(/\bв същност\b/giu, () => 'всъщност');
    add(/\bдо колкото\b/giu, () => 'доколкото');
    add(/\bот скоро\b/giu, () => 'отскоро');
    add(/\bна (долу|горе|вън|вътре|пред|зад)\b/giu, (m) => `на${m[1]}`);
    add(/\b(имам|имаш|има|имаме|имате|имат|имах|имаше|имахме|имаха|имайки) (?:в|на) предвид\b/giu, (m) => `${m[1]} предвид`);
    add(/\bвпредвид\b/giu, () => 'предвид');
    add(/\bпо-принцип\b/giu, () => 'по принцип');
    add(/\bтои\b/giu, () => 'той');
    add(/\bнеи\b/giu, () => 'ней');
    add(/съжелява/giu, () => 'съжалява');
    add(/\bотностно\b/giu, () => 'относно');
    add(/\bизвен(?=[ия])/giu, () => 'извин');
    add(/инциндент/giu, () => 'инцидент');
    add(/прецендент/giu, () => 'прецедент');
    add(/\bкомпромент(?=ир|ац)/giu, () => 'компромет');
    add(/\bконстант(?=ира)/giu, () => 'констат');
    add(/(?<=специ|матери|соци|офици|потенци|иници)ял/giu, () => 'ал');
  }),

  tableRule('BG_NE_GLAGOL', 'spelling', [[new RegExp(`\\bне(${NE_VERBS})\\b`, 'giu'), (m) => `не ${m[1]}`, MSG.ne]]),

  rule('BG_NAY', 'spelling', (ctx) => {
    scan(ctx, new RegExp(`(?<![\\p{L}-])най (?=(?:\\p{L}{2,}(?:о|ото|ен|ък|ър|ъв)|${NAY_LIST})(?![\\p{L}-]))`, 'giu'), (m) => ({ offset: m.index, length: m[0].length, rep: [`${m[0].slice(0, 3)}-`], msg: MSG.nay }));
  }),

  rule('BG_CHLEN', 'grammar', (ctx) => {
    scan(ctx, new RegExp(`(?<![\\p{L}-])(?:${PREP}) (\\p{L}{2,}(?:ът|ят))(?![\\p{L}-])`, 'giu'), (m) => {
      const w = m[1];
      if (NOT_ARTICLE.test(w) || w === w.toUpperCase()) return null;
      const stem = w.slice(0, -2);
      if (!/[аеиоуъюя]/iu.test(stem)) return null; // „път“, „свят“: -ът/-ят е част от основата
      const fixed = /ят$/iu.test(w) ? w.slice(0, -1) : `${stem}а`;
      if (!ctx.spell(fixed)) return null;
      return { offset: m.index + m[0].length - w.length, length: w.length, rep: [fixed], msg: MSG.chlen };
    });
  }),

  rule('BG_BROYNA', 'grammar', (ctx) => {
    scan(ctx, new RegExp(`\\b(?:двама|трима|четирима|петима|шестима|няколко|колко|толкова|пет|шест|седем|осем|девет|десет) (${Object.keys(PERSONS).join('|')})\\b`, 'giu'), (m) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [PERSONS[m[1].toLowerCase()]], msg: MSG.broyna }));
  }),

  tableRule('BG_ME', 'grammar', [
    [new RegExp(`\\b((?:${ME})[ие])ме\\b`, 'giu'), (m) => `${m[1]}м`, MSG.me],
    [/\bщеме\b/giu, () => 'ще', MSG.me],
  ]),

  rule('BG_ZPT_CHE', 'punctuation', (ctx) => {
    scan(ctx, new RegExp(`\\b(?:${SAY}) че(?= \\p{L})`, 'giu'), (m) => commaAt(m.index + m[0].length - 3, MSG.che));
  }),

  rule('BG_ZPT_NO', 'punctuation', (ctx) => {
    scan(ctx, /(?<=[\p{L}\p{N}»“”")]) но(?= [\p{L}«„"])/gu, (m) => {
      if (/(?:^|[^\p{L}])(?:и|а|съюзът|съюза|думата|думичката)$/iu.test(textBefore(ctx.text, m.index, 12))) return null;
      return commaAt(m.index, MSG.no);
    });
  }),

  rule('BG_MESEC', 'grammar', (ctx) => {
    const hit = (m) => (/^\p{Lu}\p{Ll}+$/u.test(m[1]) ? { offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [m[1].toLowerCase()], msg: MSG.mesec, autofix: true } : null);
    scan(ctx, new RegExp(`(?<![\\p{L}\\p{N}])(?:\\d{1,2}|през|месец|м\\.) (${MONTH_RE})\\b`, 'giu'), hit);
    scan(ctx, new RegExp(`\\b(?:от|до|за|след|преди) (${MONTH_SAFE})\\b`, 'giu'), hit);
    scan(ctx, new RegExp(`\\b(?:в|във|на|до|от|за|през|всеки|всяка|този|тази|миналия|миналата|следващия|следващата|идния|идната) (${DAY_RE})\\b`, 'giu'), hit);
  }),

  rule('BG_TIRE', 'typography', (ctx) => {
    scan(ctx, /(?<![\d-])(\d{4})-(\d{4})(?=\s?(?:г\.|година|години|годините)(?!\p{L}))/gu, (m) => ({ offset: m.index, length: m[0].length, rep: [`${m[1]}–${m[2]}`], msg: MSG.range }));
  }),

  rule('BG_KAVICHKI', 'style', (ctx) => {
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"') idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    for (let k = 0; k < idx.length; k += 2) {
      if (!/\S/.test(ctx.text[idx[k] + 1] || ' ') || !/\S/.test(ctx.text[idx[k + 1] - 1] || ' ')) return;
    }
    for (let k = 0; k < idx.length; k += 2) {
      ctx.add({ offset: idx[k], length: 1, rep: ['„'], msg: MSG.quotes });
      ctx.add({ offset: idx[k + 1], length: 1, rep: ['“'], msg: MSG.quotes });
    }
  }),

  // pr: 4 — форми като „най-оптимален“ може да липсват в речника; съветът на правилото има предимство пред общата правописна бележка
  rule('BG_PLEONAZAM', 'style', (ctx) => {
    for (const [re, fn] of [
      [/(?<![\p{L}-])(?:най|по)-((?:оптимал|идеал|максимал|минимал)(?:ен|на|но|ни|ния|ният|ната|ното|ните))\b/giu, (m) => m[1]],
      [/\bсъвместн\p{L}+ (сътрудничеств\p{L}+)/giu, (m) => m[1]],
      [/\bстар\p{L}* (ветеран\p{L}*)/giu, (m) => m[1]],
      [/\bбезплат\p{L}+ (подарък\p{L}*|подаръц\p{L}+)/giu, (m) => m[1]],
      [/\bнов\p{L}* (иноваци\p{L}+)/giu, (m) => m[1]],
      [/\b(?:моя|моята|своя|своята) (автобиография(?:та)?)\b/giu, (m) => m[1]],
    ]) scan(ctx, re, (m) => ({ offset: m.index, length: m[0].length, rep: [matchCase(m[0], fn(m))], msg: MSG.pleo, pr: 4 }));
  }),
];
