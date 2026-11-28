// Правила за македонски јазик, напишани изворно за ERATA (clean-room).
// Норма: Правопис на македонскиот јазик (Институт за македонски јазик „Крсте Мисирков“, 2015/2017).
// Се бележат само облици што се погрешни без оглед на контекстот; запирката пред „дека“ и точката кај
// датумите намерно не се проверуваат (нормата таму остава слобода или зависи од смислата).
import { M, rule, scan, tableRule } from './util.js';
import { fixMixedScript } from './sr.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const mkPack = {
  abbr: L('г год бр ул проф итн сл стр т.е т.н тел св чл в сп ред изд'),
  repeatOk: L('многу не да е така'),
};

const MONTHS = 'јануари февруари март април мај јуни јули август септември октомври ноември декември'.split(' ');
const DAYS = 'понеделник вторник среда четврток петок сабота недела'.split(' ');
const cap = (w) => w[0].toUpperCase() + w.slice(1);
const capAlt = (list) => list.map(cap).join('|');
// Придавки и прилози што редовно се степенуваат (за „нај добар“, „по-добар“).
const ADJ = 'добар добра добро добри голем голема големо големи мал мала мало мали малку многу убав убава убаво убави брз брза брзо брзи бавно лош лоша лошо лоши висок висока високо високи низок ниска ниско рано доцна често евтин евтина евтино скап скапа скапо стар стара старо стари млад млада младо млади нов нова ново нови важен важна важно важни лесен лесна лесно тежок тешка тешко силен силна силно далеку близу долг долга долго кратко'.split(' ').join('|');

const MSG = {
  neg: M('Negația „не” se scrie separat de verb', 'The negation “не” is written separately from the verb', { mk: 'Негацијата „не“ се пишува одделно од глаголот' }),
  spell: M('Formă greșită; scrierea normată este alta', 'Incorrect form; the standard spelling differs', { mk: 'Неправилен облик; правописот бара поинакво пишување' }),
  join: M('Se scrie într-un cuvânt', 'Written as one word', { mk: 'Се пишува слеано' }),
  split: M('Se scrie în două cuvinte', 'Written as two words', { mk: 'Се пишува разделено' }),
  degree: M('Particulele „по” și „нај” se scriu legat de adjectiv/adverb', 'The particles “по” and “нај” are joined to the adjective/adverb', { mk: 'Честичките „по“ и „нај“ се пишуваат слеано со придавката или прилогот' }),
  se: M('Pronumele „сѐ” (tot) se scrie cu accent', 'The pronoun “сѐ” (everything) takes a grave accent', { mk: 'Заменката „сѐ“ се пишува со надреден знак' }),
  mixed: M('Litere latine în interiorul unui cuvânt chirilic', 'Latin letters inside a Cyrillic word', { mk: 'Латинични букви во кириличен збор' }),
  month: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { mk: 'Имињата на месеците и деновите се пишуваат со мала буква' }),
  comma: (w) => M(`Se pune virgulă înainte de „${w}”`, `A comma is needed before “${w}”`, { mk: `Пред „${w}“ се пишува запирка` }),
  quotes: M('Ghilimelele macedonene sunt „…“', 'Macedonian quotation marks are „…“', { mk: 'Македонските наводници се „…“' }),
  dash: M('Între ani se folosește linia (–), nu cratima', 'Use an en dash (–) between years, not a hyphen', { mk: 'Меѓу години се пишува црта (–), а не цртичка' }),
  pleo: M('Pleonasm: un cuvânt este de prisos', 'Pleonasm: one word is redundant', { mk: 'Плеоназам: еден збор е вишок' }),
};

export const mkRules = [
  tableRule('MK_NE_GLAGOL', 'spelling', [
    [/\bне(знам|знаеш|знае|знаеме|знаете|знаат|можам|можеш|може|можеме|можете|можат|сакам|сакаш|сака|сакаме|сакате|сакаат|треба|мора|морам|сум|сме|сте|разбирам|верувам)\b/giu, 'не $1', MSG.neg],
    [/\bнее\b/giu, 'не е', MSG.neg],
  ]),

  tableRule('MK_PISUVANJE', 'spelling', [
    [/\b[Кк]ј?е\b/gu, () => 'ќе', MSG.spell],
    [/\bбидејки\b/giu, 'бидејќи', MSG.spell],
    [/\b(нај)?повеке\b/giu, (m) => `${m[1] || ''}повеќе`, MSG.spell],
    [/\bвеке\b/giu, 'веќе', MSG.spell],
    [/\bмегу(\p{L}*)/giu, 'меѓу$1', MSG.spell],
    [/\bкерк(а|ата|и|ите|о)\b/giu, 'ќерк$1', MSG.spell],
    [/\bсрек(а|ата|ен|на|но|ни)\b/giu, 'среќ$1', MSG.spell],
    [/\bлуге(то)?\b/giu, (m) => `луѓе${m[1] || ''}`, MSG.spell],
    [/\b(доа|нао)га(\p{L}*)/giu, '$1ѓа$2', MSG.spell],
    [/\bсеуште\b/giu, 'сѐ уште', MSG.split],
    [/\bистотака\b/giu, 'исто така', MSG.split],
    [/\bзатоашто\b/giu, 'затоа што', MSG.split],
    [/\bда ли\b/giu, 'дали', MSG.join],
    [/\bможе би\b/giu, 'можеби', MSG.join],
    [/\bдо видување\b/giu, 'довидување', MSG.join],
  ]),

  tableRule('MK_STEPENUVANJE', 'spelling', [
    [new RegExp(`\\b(нај) (${ADJ})\\b`, 'giu'), '$1$2', MSG.degree],
    [new RegExp(`\\b(нај|по)-(${ADJ})\\b`, 'giu'), '$1$2', MSG.degree],
  ]),

  tableRule('MK_SE_AKCENT', 'spelling', [
    [/\bпред се\b(?!̀)(?! (?:да|ќе|што)\b)/giu, 'пред сѐ', MSG.se],
    [/\bи покрај се\b(?!̀)/giu, 'и покрај сѐ', MSG.se],
    [/\bсе на се\b(?!̀)/giu, 'сѐ на сѐ', MSG.se],
    [/\bсе повеќе и повеќе\b/giu, 'сѐ повеќе и повеќе', MSG.se],
  ]),

  rule('MK_MESANO_PISMO', 'spelling', (ctx) => {
    const cyr = /\p{Script=Cyrillic}/u;
    const lat = /\p{Script=Latin}/u;
    for (const w of ctx.words) {
      if (!cyr.test(w.text) || !lat.test(w.text)) continue;
      let pos = w.start;
      for (const part of w.text.split(/(['’ʼ-])/)) {
        const fixed = fixMixedScript(part, false);
        if (fixed && fixed !== part) ctx.add({ offset: pos, length: part.length, rep: [fixed], msg: MSG.mixed, autofix: true });
        pos += part.length;
      }
    }
  }),

  rule('MK_GOLEMA_BUKVA', 'grammar', (ctx) => {
    const lower = (m) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [m[1].toLowerCase()], msg: MSG.month, autofix: true });
    scan(ctx, new RegExp(`(?<![\\d.,])\\d{1,2}\\.? (${capAlt(MONTHS)})\\b`, 'gu'), lower);
    scan(ctx, new RegExp(`\\b[Вв]о (${capAlt(MONTHS)})\\b`, 'gu'), lower);
    scan(ctx, new RegExp(`\\b(?:[Вв]о|секој|секоја|минатиот|минатата|следниот|следната|идниот|идната) (${capAlt(DAYS)})\\b`, 'gu'), lower);
  }),

  rule('MK_ZAPIRKA_NO', 'punctuation', (ctx) => {
    scan(ctx, /(?<!\p{L})(\p{L}{1,64})( {1,8})(но|ама)(?= {1,8}\p{L})(?! {1,8}баш)/gu, (m) => {
      if (/^(?:и|а|па|но|ама|или|туку)$/iu.test(m[1])) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}, ${m[3]}`], msg: MSG.comma(m[3]) };
    });
  }),

  rule('MK_NAVODNICI', 'style', (ctx) => {
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"' && !ctx.protectedAt(i)) idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    idx.forEach((o, k) => ctx.add({ offset: o, length: 1, rep: [k % 2 ? '“' : '„'], msg: MSG.quotes }));
  }),

  rule('MK_CRTA_OPSEG', 'typography', (ctx) => {
    scan(ctx, /(?<![\d\-–./])(1\d{3}|20\d{2})-(1\d{3}|20\d{2})(?![\d\-–/]|\.\d)/g, (m) => {
      if (ctx.protectedAt(m.index) || Number(m[2]) <= Number(m[1])) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}–${m[2]}`], msg: MSG.dash };
    });
  }),

  tableRule('MK_PLEONAZAM', 'style', [
    [/\b(?:но|ама) меѓутоа\b/giu, 'меѓутоа', MSG.pleo],
    [/\bоколу десетина\b/giu, 'десетина', MSG.pleo],
    [/\bнајоптимал(ен|на|но|ни)\b/giu, 'оптимал$1', MSG.pleo],
    [/\b(?:повторно пак|пак повторно)\b/giu, 'повторно', MSG.pleo],
    [/\b(слегува|слезе|слегов|слеговме|слегоа|слези) долу\b/giu, '$1', MSG.pleo],
    [/\b(се качува|се качи|се качив|се качија|качи се) горе\b/giu, '$1', MSG.pleo],
  ]),
];
