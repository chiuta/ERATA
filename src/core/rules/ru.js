// Правила для русского языка, сформулированные самостоятельно для ERATA (clean-room: без заимствований
// из других корректоров). Ориентир — действующая норма («Правила русской орфографии и пунктуации», 1956,
// и академический справочник под ред. В. В. Лопатина, 2006). Только случаи с высокой точностью.
import { M, rule, scan, matchCase, tableRule, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const ruPack = {
  abbr: L(`г гг в вв ул д кв корп стр см ср т тт тыс млн млрд руб коп им проф акад доц др пр напр прим рис табл гл ч п пп ст тел обл оз пос дер
    н.э т.е т.д т.п т.к т.н и.о англ рус лат нем франц греч`),
  repeatOk: L('ну ой ай ха хи ох ах эх'),
};

// Латинские буквы-двойники внутри кириллического слова.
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

/** Вставка запятой: заменяет пробел перед словом на «, ». */
const commaAt = (offset, msg) => ({ offset, length: 1, rep: [', '], msg });

const MSG = {
  mix: M('Literă latină într-un cuvânt chirilic', 'Latin letter inside a Cyrillic word', { ru: 'Латинская буква в кириллическом слове' }),
  orfo: M('Formă greșită; norma cere altă scriere', 'Misspelling; the standard form is different', { ru: 'Ошибочное написание' }),
  defis: M('Scriere cu cratimă / separată greșită', 'Wrong hyphenation or word division', { ru: 'Ошибка в слитном, раздельном или дефисном написании' }),
  ne: M('„не” se scrie separat de verb', '“не” is written separately from a verb', { ru: '«Не» с глаголами пишется раздельно' }),
  tsya: M('După acest cuvânt urmează infinitivul (-ться)', 'An infinitive (-ться) is required here', { ru: 'Здесь нужен инфинитив: «-ться»' }),
  formy: M('Formă neliterară', 'Non-standard form', { ru: 'Ненормативная форма' }),
  predlog: M('Prepoziția cere altă formă', 'The preposition requires a different form', { ru: 'Ошибка в предложном управлении' }),
  oOb: M('Înaintea unei vocale se folosește „об”', 'Use “об” before a vowel', { ru: 'Перед гласной — предлог «об»' }),
  chto: M('Virgulă înaintea conjuncției', 'Comma required before the conjunction', { ru: 'Перед союзом нужна запятая' }),
  no: M('Virgulă înainte de „но”', 'Comma required before “но”', { ru: 'Перед союзом «но» нужна запятая' }),
  vvod: M('Cuvântul incident se desparte prin virgulă', 'Parenthetical word must be set off by a comma', { ru: 'Вводное слово выделяется запятой' }),
  chislo: M('Terminația numeralului scris cu cifre este greșită', 'Wrong ordinal ending after digits', { ru: 'Неверное наращение порядкового числительного' }),
  mesyac: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { ru: 'Названия месяцев и дней недели пишутся со строчной буквы' }),
  tire: M('Folosiți linia de pauză (—), nu cratima', 'Use an em dash (—), not a hyphen', { ru: 'Здесь нужно тире (—), а не дефис' }),
  range: M('Interval: linie de pauză, nu cratimă', 'Use a dash in ranges', { ru: 'В диапазоне ставится тире, а не дефис' }),
  quotes: M('Stil: ghilimelele rusești sunt «…»', 'Style: Russian uses «…» quotation marks', { ru: 'Стиль: в русском тексте приняты кавычки-«ёлочки»' }),
  pleo: M('Pleonasm', 'Pleonasm', { ru: 'Плеоназм (речевая избыточность)' }),
};

const TIME = '(?:часа|часов|дня|дней|суток|недели|недель|месяца|месяцев|года|лет|минуты|минут|секунды|секунд|времени|десятилетий|столетий|веков|всего|всей|этого|этой|последних|долгого|долгих|нескольких|многих|двух|тр[её]х|четыр[её]х|пяти|\\d+)';
const NE_VERBS = 'знаю|знаешь|знает|знаем|знаете|знают|знал|знала|знали|хочу|хочешь|хочет|хотим|хотите|хотят|хотел|хотела|хотели|могу|можешь|может|можем|можете|могут|мог|могла|могли|буду|будешь|будет|будем|будете|будут|был|была|было|были|надо|умею|люблю|любит|помню|понимаю|понял|думаю|вижу|верю';
const MODAL = 'надо|нужно|нельзя|можно|хочу|хочешь|хочет|хотим|хотите|хотят|хотел|хотела|хотели|хочется|хотелось|должен|должна|должно|должны|могу|можешь|можем|можете|могут|буду|будешь|будет|будем|будете|будут|собираюсь|собирается|пришлось|прид[её]тся|умею|умеет|пытаюсь|пытается';
const SAY = 'знают|знает|знаешь|знаем|знаете|думает|думаешь|думаем|думаете|понимает|понимаешь|вижу|видел|видела|слышал|слышала|помню|чувствую|сказал|сказала|сказали|говорит|говорил|говорила|говорили|думаю|думал|думала|думали|знаю|знал|знала|знали|понял|поняла|поняли|понимаю|считаю|считает|надеюсь|уверен|уверена|уверены|кажется|оказалось|жаль|сообщил|сообщила|сообщили|заявил|заявила|заявили|ответил|ответила|ответили|решил|решила|решили|вижу|видно|слышал|слышала|слышали|помню|боюсь|рад|рады|заметил|заметила|заметили|объяснил|объяснила|написал|написала|написали';
const WISH = 'хочу|хочешь|хочет|хотим|хотите|хотят|хотел|хотела|хотели|прошу|просил|просила|просили|нужно|надо|необходимо|важно|сказал|сказала|попросил|попросила|требую|требует|желаю';
const GEN2DAT = { приказа: 'приказу', договора: 'договору', закона: 'закону', плана: 'плану', графика: 'графику', распоряжения: 'распоряжению', решения: 'решению', постановления: 'постановлению', расписания: 'расписанию', устава: 'уставу', указа: 'указу' };
const PO = { приезду: 'приезде', прилёту: 'прилёте', прилету: 'прилёте', прибытию: 'прибытии', истечению: 'истечении' };
const LOZH = { ложить: 'класть', ложишь: 'кладёшь', ложит: 'кладёт', ложат: 'кладут', ложил: 'клал', ложила: 'клала', ложили: 'клали' };
const FORMS = { хочут: 'хотят', хотит: 'хочет', хочем: 'хотим', ехай: 'поезжай', ехайте: 'поезжайте', едь: 'поезжай', едьте: 'поезжайте', ездиют: 'ездят', ездию: 'езжу', пекёт: 'печёт', пекет: 'печёт', текёт: 'течёт', текет: 'течёт', жгёт: 'жжёт', жгет: 'жжёт', берегёт: 'бережёт', берегет: 'бережёт', ляжь: 'ляг', ляжьте: 'лягте' };
const ORD = { ый: 'й', ий: 'й', ой: 'й', ая: 'я', ое: 'е', ые: 'е', ого: 'го', его: 'го', ому: 'му', ему: 'му', ым: 'м', им: 'м', ом: 'м', ем: 'м', ых: 'х', их: 'х', ую: 'ю', ыми: 'ми' };

const MONTH_RE = '(?:Январ|Феврал|Апрел|Июн|Июл|Сентябр|Ноябр|Декабр)(?:ь|я|ю|е|ём|ем)';
const DAY_RE = 'Понедельник(?:а|у|ом|е|и|ам)?|Вторник(?:а|у|ом|е|и|ам)?|Сред(?:а|у|ы|е|ой|ам)|Четверг(?:а|у|ом|е|и|ам)?|Пятницу|Суббот(?:а|у|ы|е|ой|ам)|Воскресень(?:е|я|ю|ем|ям)';

export const ruRules = [
  rule('RU_LATIN_MIX', 'spelling', (ctx) => mixedScript(ctx, HOMO, MSG.mix)),

  tableRule('RU_ORFO', 'spelling', [
    [/\bвобще\b/giu, 'вообще', MSG.orfo],
    [/\bво?общем\b/giu, 'в общем', MSG.orfo],
    [/\bвследствии\b/giu, 'вследствие', MSG.orfo],
    [/\bвпоследствие\b/giu, 'впоследствии', MSG.orfo],
    [new RegExp(`\\bв течении(?= ${TIME}\\b)`, 'giu'), () => 'в течение', MSG.orfo],
    [/\bв виду(?= того,? что\b)/giu, () => 'ввиду', MSG.orfo],
    [/\b(?:в ?краци[ие]|в кратце)\b/giu, 'вкратце', MSG.orfo],
    [/\bпо мимо\b/giu, 'помимо', MSG.orfo],
    [/\b(?:черезчур|через чур)\b/giu, 'чересчур', MSG.orfo],
    [/\bпри[дт]ти\b/giu, 'прийти', MSG.orfo],
    [/\bкоординальн(?=\p{L})/giu, () => 'кардинальн', MSG.orfo],
    [/\bсимпотичн(?=\p{L})/giu, () => 'симпатичн', MSG.orfo],
    [/\bизвен(?=и|ите|ить|яюсь|ения)/giu, () => 'извин', MSG.orfo],
    [/\bздраствуй/giu, 'здравствуй', MSG.orfo],
    [/\bагенств(?=\p{L})/giu, () => 'агентств', MSG.orfo],
    [/\bбудующ(?=\p{L})/giu, () => 'будущ', MSG.orfo],
    [/\bследущ(?=\p{L})/giu, () => 'следующ', MSG.orfo],
    [/\bучавств(?=\p{L})/giu, () => 'участв', MSG.orfo],
    [/(?<=\p{L}|\b)чуств(?=\p{L})/giu, () => 'чувств', MSG.orfo],
    [/\b(не)?приемлим(?=\p{L})/giu, (m) => `${m[1] || ''}приемлем`, MSG.orfo],
    [/прецендент/giu, 'прецедент', MSG.orfo],
    [/\bинциндент/giu, 'инцидент', MSG.orfo],
    [/\bкомпроментир/giu, 'компрометир', MSG.orfo],
    [/\bконстантир(?=ова|у)/giu, () => 'констатир', MSG.orfo],
    [/\bскурпул[её]зн/giu, (m) => `скрупул${m[0].slice(7, 8)}зн`, MSG.orfo],
    [/\bэкспрессо\b/giu, 'эспрессо', MSG.orfo],
    [/\bньюанс/giu, 'нюанс', MSG.orfo],
  ]),

  rule('RU_DEFIS', 'spelling', (ctx) => {
    const add = (re, fn) => scan(ctx, re, (m) => {
      const r = fn(m);
      return r ? { offset: m.index, length: m[0].length, rep: [].concat(r).map((x) => matchCase(m[0], x)), msg: MSG.defis } : null;
    });
    add(/(?<=\p{L}) нибудь\b/gu, () => '-нибудь');
    add(/\bкое (что|кто|как|где|куда|когда|чего|кого|чему|кому|чем|кем|какой|какая|какое|какие|каких|каким|какими|какую)\b/giu, (m) => `кое-${m[1]}`);
    add(/\bиз (за|под)\b/giu, (m) => `из-${m[1]}`);
    add(/\b(вс[её]|опять|довольно|так) таки\b/giu, (m) => `${m[1]}-таки`);
    add(/\bв общем то\b/giu, () => 'в общем-то');
    add(/(?<![\p{L}-])по ([а-яё]+(?:[йнсзтдьшжр]ски|чески|жески|[еа]цки))(?![\p{L}-])/giu, (m) => (m[1] === m[1].toLowerCase() && m[1] !== 'цацки' ? `по-${m[1]}` : null));
    add(/(?<![\p{L}-])(\p{L}{2,})-(бы|ли|же)(?![\p{L}-])/gu, (m) => `${m[1]} ${m[2]}`);
    add(/\bкак-(будто|раз)\b/giu, (m) => `как ${m[1]}`);
    add(/\b(вс[её])-равно\b/giu, (m) => `${m[1]} равно`);
    add(/\bпо-(этому|тому)\b/giu, (m) => `по${m[1]}`);
    add(/\b(потому|так)-что\b/giu, (m) => `${m[1]} что`);
    add(/\bто-есть\b/giu, () => 'то есть');
    add(/\bпо-(больше|меньше|раньше|позже|лучше|быстрее|дальше|ближе|немногу|тихоньку)\b/giu, (m) => `по${m[1]}`);
    add(/(?<=^|[.!?…]\s+)(Во) (первых|вторых)(?=,)/gu, (m) => `${m[1]}-${m[2]}`);
    add(/(?<=^|[.!?…]\s+)В третьих(?=,)/gu, () => 'В-третьих');
  }),

  tableRule('RU_NE_GLAGOL', 'spelling', [[new RegExp(`\\bне(${NE_VERBS})\\b`, 'giu'), (m) => `не ${m[1]}`, MSG.ne]]),

  rule('RU_TSYA', 'grammar', (ctx) => {
    scan(ctx, new RegExp(`\\b(?:${MODAL}) (?:не )?(\\p{L}{2,})тся\\b`, 'giu'), (m) => {
      const start = m.index + m[0].length - m[1].length - 3;
      const fixed = `${m[1]}ться`;
      if (!ctx.spell(fixed)) return null;
      return { offset: start, length: m[1].length + 3, rep: [fixed], msg: MSG.tsya };
    });
  }),

  tableRule('RU_FORMY', 'grammar', [
    [/\b(?:ложить|ложишь|ложит|ложат|ложил|ложила|ложили)\b/giu, (m) => LOZH[m[0].toLowerCase()], MSG.formy],
    [/\b(?:хочут|хотит|хочем|ехайте|ехай|едьте|едь|ездиют|ездию|пек[её]т|тек[её]т|жг[её]т|берег[её]т|ляжьте|ляжь)\b/giu, (m) => FORMS[m[0].toLowerCase()], MSG.formy],
    [/\bихн(?:ий|его|ему|им|ем|яя|ей|юю|ее|ие|их|ими)\b/giu, () => 'их', MSG.formy],
    [/\b(?:пальт(?:а|у|ом|е|ами|ах)|польт(?:а|ами|ах)?)\b/giu, () => 'пальто', MSG.formy],
    [/(?<!\bтем )\bболее (лучше|хуже|красивее|быстрее|сильнее|умнее|выше|дешевле|дороже|проще|легче)\b/giu, (m) => m[1], MSG.formy],
  ]),

  rule('RU_PREDLOG', 'grammar', (ctx) => {
    scan(ctx, new RegExp(`\\bсогласно (${Object.keys(GEN2DAT).join('|')})\\b`, 'giu'), (m) => {
      const o = m.index + m[0].length - m[1].length;
      return { offset: o, length: m[1].length, rep: [matchCase(m[1], GEN2DAT[m[1].toLowerCase()])], msg: MSG.predlog };
    });
    scan(ctx, new RegExp(`\\bпо (${Object.keys(PO).join('|')})\\b`, 'giu'), (m) => {
      const o = m.index + m[0].length - m[1].length;
      return { offset: o, length: m[1].length, rep: [PO[m[1].toLowerCase()]], msg: MSG.predlog };
    });
    scan(ctx, /\bв (аэропорте)\b/giu, (m) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [matchCase(m[1], 'аэропорту')], msg: MSG.predlog }));
    // «о» → «об» перед а, и, о, у, э
    scan(ctx, /(?<![\p{L}\p{N}-])([Оо]) ([аиоуэАИОУЭ]\p{L}+)/gu, (m) => {
      if (m[1] === 'О' && m[2][0] !== m[2][0].toLowerCase()) return null; // обращение: «О Игорь!»
      if (/^(?:ужас|ирония|если|увы|эврика)$/iu.test(m[2])) return null; // междометие «о»
      const before = textBefore(ctx.text, m.index, 16);
      if (/[,—–:;(«„"]$/u.test(before) || /(?:букв[аыуе]|буквой|звук|звука|гласн\p{L}+)$/iu.test(before)) return null;
      return { offset: m.index, length: 1, rep: [m[1] === 'О' ? 'Об' : 'об'], msg: MSG.oOb };
    });
  }),

  rule('RU_ZPT_CHTO', 'punctuation', (ctx) => {
    scan(ctx, new RegExp(`\\b(?:${SAY}) что(?= (?!попало|угодно|ни|ли|есть|называется|к)\\p{L})`, 'giu'), (m) => commaAt(m.index + m[0].length - 4, MSG.chto));
    scan(ctx, /(?<=[\p{L}\p{N}]) потому что(?= [\p{L}])/gu, (m) => {
      if (/(?:^|[^\p{L}])(?:не|и|а|но|только|именно|лишь|как|вот|ведь|просто|всё|все|это|тем|причина|причине|причину)$/iu.test(textBefore(ctx.text, m.index, 10))) return null;
      return commaAt(m.index, MSG.chto);
    });
    scan(ctx, new RegExp(`\\b(?:${WISH}) (чтобы|чтоб)(?= \\p{L})`, 'giu'), (m) => commaAt(m.index + m[0].length - m[1].length - 1, MSG.chto));
  }),

  rule('RU_ZPT_NO', 'punctuation', (ctx) => {
    scan(ctx, /(?<=[\p{L}\p{N}»”")]) но(?= [\p{L}«„"])/gu, (m) => {
      if (/(?:^|[^\p{L}])(?:и|а|союз|союза|союзом|слово|слова|частица|театр|театра|театре)$/iu.test(textBefore(ctx.text, m.index, 12))) return null;
      return commaAt(m.index, MSG.no);
    });
  }),

  rule('RU_ZPT_VVOD', 'punctuation', (ctx) => {
    scan(ctx, /\b(?:во-первых|во-вторых|в-третьих|в-четв[её]ртых|в-пятых)(?= \p{L})/giu, (m) => commaAt(m.index + m[0].length, MSG.vvod));
  }),

  tableRule('RU_CHISLO', 'typography', [[/(?<=\d)-(ыми|ого|его|ому|ему|ый|ий|ой|ая|ое|ые|ым|им|ом|ем|ых|их|ую)\b/giu, (m) => `-${ORD[m[1].toLowerCase()]}`, MSG.chislo]]),

  rule('RU_MESYAC', 'grammar', (ctx) => {
    const hit = (m) => (/^\p{Lu}\p{Ll}+$/u.test(m[1]) ? { offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [m[1].toLowerCase()], msg: MSG.mesyac, autofix: true } : null);
    scan(ctx, new RegExp(`\\b(?:в|с|до|к|от|на|за|по|после|около|начале|конце|середине) (${MONTH_RE})\\b`, 'giu'), hit);
    scan(ctx, new RegExp(`\\b(?:в|во|по|к|ко|до|с|со|на|от|кажд(?:ый|ую|ое)) (${DAY_RE})\\b`, 'giu'), hit);
  }),

  rule('RU_TIRE', 'typography', (ctx) => {
    scan(ctx, /(?<=[\p{L}»”")]) - (?=[\p{L}«„"])/gu, (m) => ({ offset: m.index, length: 3, rep: [' — '], msg: MSG.tire, pr: 2.5 }));
    scan(ctx, /(?<![\d-])(\d{4})-(\d{4})(?=\s?(?:гг\.|годы|годов|годах|годам|годами)(?!\p{L}))/gu, (m) => ({ offset: m.index, length: m[0].length, rep: [`${m[1]}–${m[2]}`, `${m[1]}—${m[2]}`], msg: MSG.range, pr: 2.5 }));
  }),

  rule('RU_KAVYCHKI', 'style', (ctx) => {
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"') idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    for (let k = 0; k < idx.length; k += 2) {
      if (!/\S/.test(ctx.text[idx[k] + 1] || ' ') || !/\S/.test(ctx.text[idx[k + 1] - 1] || ' ')) return;
    }
    for (let k = 0; k < idx.length; k += 2) {
      ctx.add({ offset: idx[k], length: 1, rep: ['«'], msg: MSG.quotes });
      ctx.add({ offset: idx[k + 1], length: 1, rep: ['»'], msg: MSG.quotes });
    }
  }),

  tableRule('RU_PLEONASM', 'style', [
    [/\bпрейскурант цен\b/giu, 'прейскурант', MSG.pleo],
    [/\bсвободн\p{L}+ (ваканси\p{L}+)/giu, (m) => m[1], MSG.pleo],
    [/\bпамятн\p{L}+ (сувенир\p{L}*)/giu, (m) => m[1], MSG.pleo],
    [/\bглавн\p{L}+ (суть|сути|сутью)\b/giu, (m) => m[1], MSG.pleo],
    [/\bсовместн\p{L}+ (сотрудничеств\p{L}+)/giu, (m) => m[1], MSG.pleo],
    [/\b(январе|феврале|марте|апреле|мае|июне|июле|августе|сентябре|октябре|ноябре|декабре) месяце\b/giu, (m) => m[1], MSG.pleo],
    [/\b(?:своя|моя) (автобиография)\b/giu, (m) => m[1], MSG.pleo],
    [/\bвпервые (дебютировал\p{L}*)/giu, (m) => m[1], MSG.pleo],
  ]),
];
