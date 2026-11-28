// Правила для української мови, сформульовані самостійно для ERATA (clean-room: без запозичень з інших
// коректорів). Орієнтир — чинний «Український правопис» (редакція 2019 р.) та загальновизнані поради з культури
// мовлення. Лише випадки з високою точністю; суперечливі рекомендації (напр. «пів години», «у якості») не охоплено.
import { M, rule, scan, matchCase, tableRule, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const ukPack = {
  abbr: L(`р рр вул буд кв корп стор див пор т тис млн млрд грн коп ім проф акад доц ін напр прим рис табл гл ч п пп ст тел обл бл м смт
    н.е т.д т.п т.ін англ укр лат нім франц грец`),
  repeatOk: L('ну ой ай ха хи ох ах ех'),
};

// Латинські літери-двійники всередині кириличного слова.
const HOMO = { a: 'а', c: 'с', e: 'е', i: 'і', o: 'о', p: 'р', x: 'х', y: 'у', A: 'А', B: 'В', C: 'С', E: 'Е', H: 'Н', I: 'І', K: 'К', M: 'М', O: 'О', P: 'Р', T: 'Т', X: 'Х' };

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

/** Вставлення коми: замінює пробіл перед словом на «, ». */
const commaAt = (offset, msg) => ({ offset, length: 1, rep: [', '], msg });

const MSG = {
  mix: M('Literă latină într-un cuvânt chirilic', 'Latin letter inside a Cyrillic word', { uk: 'Латинська літера в кириличному слові' }),
  rus: M('Literă inexistentă în alfabetul ucrainean', 'This letter is not part of the Ukrainian alphabet', { uk: 'Цієї літери немає в українській абетці' }),
  apos: M('Lipsește apostroful', 'Missing apostrophe', { uk: 'Пропущено апостроф' }),
  orfo: M('Scriere greșită (legat / separat / cu cratimă)', 'Wrong spelling (joined / separate / hyphenated)', { uk: 'Помилка в написанні разом, окремо чи через дефіс' }),
  tsya: M('În ucraineană se scrie „-ться” / „-тися”', 'Ukrainian spells “-ться” / “-тися”', { uk: 'Правильно: «-ться» або «-тися»' }),
  ne: M('„не” se scrie separat de verb', '“не” is written separately from a verb', { uk: '«Не» з дієсловами пишеться окремо' }),
  gram: M('Construcție gramaticală greșită', 'Incorrect grammatical construction', { uk: 'Граматична помилка' }),
  dva: M('După „два, три, чотири” substantivul stă la nominativ plural', 'After “два, три, чотири” use the nominative plural', { uk: 'Після «два, три, чотири» — називний відмінок множини' }),
  shcho: M('Virgulă înaintea conjuncției', 'Comma required before the conjunction', { uk: 'Перед сполучником потрібна кома' }),
  ale: M('Virgulă înainte de „але”', 'Comma required before “але”', { uk: 'Перед «але» потрібна кома' }),
  chyslo: M('Terminația numeralului scris cu cifre este greșită', 'Wrong ordinal ending after digits', { uk: 'Неправильне нарощення порядкового числівника' }),
  mis: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { uk: 'Назви місяців і днів тижня пишуться з малої літери' }),
  tyre: M('Folosiți linia de pauză (—), nu cratima', 'Use an em dash (—), not a hyphen', { uk: 'Тут потрібне тире (—), а не дефіс' }),
  range: M('Interval: linie de pauză, nu cratimă', 'Use a dash in ranges', { uk: 'У діапазоні ставиться тире, а не дефіс' }),
  quotes: M('Stil: ghilimelele ucrainene sunt «…»', 'Style: Ukrainian uses «…» quotation marks', { uk: 'Стиль: в українському тексті вживають лапки «…»' }),
  surzh: M('Calc sau pleonasm; există o formă literară', 'Calque or pleonasm; prefer the standard expression', { uk: 'Калька або плеоназм; є нормативний відповідник' }),
};

const A = "'";
const TIME = '(?:години|годин|дня|днів|доби|тижня|тижнів|місяця|місяців|року|років|хвилини|хвилин|часу|десятиліть|століть|всього|усього|цього|останніх|довгого|кількох|багатьох|двох|трьох|чотирьох|\\d+)';
const NE_VERBS = 'знаю|знаєш|знає|знаємо|знаєте|знають|знав|знала|знали|хочу|хочеш|хоче|хочемо|хочете|хочуть|хотів|хотіла|хотіли|можу|можеш|може|можемо|можете|можуть|міг|могла|могли|буду|будеш|буде|будемо|будете|будуть|був|була|було|були|треба|можна|вмію|люблю|розумію|думаю|бачу|вірю';
const SAY = 'сказав|сказала|сказали|каже|кажуть|казав|казала|думаю|думав|думала|знаю|знав|знала|вважаю|вважає|сподіваюся|сподіваюсь|впевнений|впевнена|упевнений|упевнена|здається|шкода|повідомив|повідомила|повідомили|заявив|заявила|заявили|відповів|відповіла|зрозумів|зрозуміла|розумію|бачу|чув|чула|вирішив|вирішила|написав|написала|радий|боюся|боюсь|виявилося|виявилось';
const WISH = 'хочу|хочеш|хоче|хочемо|хочете|хочуть|хотів|хотіла|хотіли|прошу|просив|просила|треба|потрібно|необхідно|важливо|сказав|сказала|попросив|попросила|вимагаю|вимагає|бажаю';
const ZGIDNO = { наказу: 'з наказом', закону: 'із законом', договору: 'з договором', рішення: 'з рішенням', плану: 'з планом', графіку: 'з графіком', розпорядження: 'з розпорядженням', постанови: 'з постановою', статуту: 'зі статутом', розкладу: 'з розкладом', правил: 'з правилами' };
const DVA = { брата: 'брати', сина: 'сини', дня: 'дні', року: 'роки', місяця: 'місяці', тижня: 'тижні', раза: 'рази', метра: 'метри', кілометра: 'кілометри', долара: 'долари', відсотка: 'відсотки', студента: 'студенти', стола: 'столи', тома: 'томи', номера: 'номери', учня: 'учні', хлопця: 'хлопці', чоловіка: 'чоловіки', будинка: 'будинки' };
const UCHAST = { приймати: 'брати', приймає: 'бере', приймаю: 'беру', приймаємо: 'беремо', приймають: 'беруть', приймав: 'брав', приймала: 'брала', приймали: 'брали', прийняти: 'взяти', прийняв: 'взяв', прийняла: 'взяла', прийняли: 'взяли', прийме: 'візьме', приймуть: 'візьмуть' };
const ZAKL = { заключати: 'укладати', заключити: 'укласти', заключив: 'уклав', заключила: 'уклала', заключили: 'уклали', заключає: 'укладає', заключають: 'укладають' };
const ORD = { ий: 'й', ій: 'й', ого: 'го', ому: 'му', ої: 'ї', их: 'х', им: 'м', ими: 'ми' };

const MONTH_RE = '(?:Січ|Берез|Квіт|Трав|Черв|Лип|Серп|Верес|Груд)(?:ень|ня|ні|нем|ню)|Лют(?:ий|ого|ому|им)';
const DAY_RE = 'Понеділ(?:ок|ка|ку|ком)|Вівтор(?:ок|ка|ку|ком)|Четвер(?:га|гу|гом)?|Субот(?:а|у|и|і|ою)|Неділ(?:я|ю|і|ею)';

export const ukRules = [
  rule('UK_LATIN_MIX', 'spelling', (ctx) => mixedScript(ctx, HOMO, MSG.mix)),

  rule('UK_RUS_LITERY', 'spelling', (ctx) => {
    const hits = ctx.words.filter((w) => /[ыэъё]/iu.test(w.text) && /^[\p{Script=Cyrillic}'’ʼ-]+$/u.test(w.text));
    if (!hits.length || hits.length > 4) return; // багато таких слів — імовірно, цитата іншою мовою
    const map = { ы: 'и', э: 'е', ъ: A, Ы: 'И', Э: 'Е', Ъ: A };
    for (const w of hits) {
      const rep = /ё/iu.test(w.text) ? [] : [w.text.replace(/[ыэъ]/giu, (c) => map[c])];
      ctx.add({ offset: w.start, length: w.text.length, rep, msg: MSG.rus });
    }
  }),

  tableRule('UK_APOSTROF', 'spelling', [
    [/п(?=ят)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/(?:дев|пам)(?=ят)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\bм(?=яс|як|яч|ят)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/в(?=яз)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\b(?:ім|тім|вим|плем|полум)(?=я\b)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\bсім(?=(?:я|ї|ю|єю|ям|ях|ями|ей)\b)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\b(?:об|суб)(?=є)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\bз(?=єдн|ясу|яв|їзд|їх|їв|їс|їд|їж)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\b(?:роз|під|від|над)(?=єдн)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\b(?:в|під|об|роз|від|над)(?=ї)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\b[бп](?=(?:ю|єш|є|ємо|єте|ють)\b)/giu, (m) => `${m[0]}${A}`, MSG.apos],
    [/\b(?:комп(?=ютер)|інтерв(?=ю)|кав(?=ярн)|бур(?=ян)|(?:любов|кров|матір)(?=ю\b)|(?:подвір|сузір|здоров|солов)(?=[яїю]))/giu, (m) => `${m[0]}${A}`, MSG.apos],
  ]),

  rule('UK_ORFO', 'spelling', (ctx) => {
    const add = (re, fn) => scan(ctx, re, (m) => {
      const r = fn(m);
      return r ? { offset: m.index, length: m[0].length, rep: [].concat(r).map((x) => matchCase(m[0], x)), msg: MSG.orfo } : null;
    });
    add(/\bбудь-?ласка\b/giu, () => 'будь ласка');
    add(/\bнажаль\b/giu, () => 'на жаль');
    add(/\bна разі\b/giu, () => 'наразі');
    add(/\bна справді\b/giu, () => 'насправді');
    add(/\bдоречі\b/giu, () => 'до речі');
    add(/\bбудь (який|яка|яке|які|якого|якої|якому|якій|яких|яку)\b/giu, (m) => `будь-${m[1]}`);
    add(/(?<=\p{L}) небудь\b/gu, () => '-небудь');
    add(/\bде-(хто|що|який|яка|яке|які|яких|яким|якими|кого|чого|кому)\b/giu, (m) => `де${m[1]}`);
    add(/(?<=^|[.!?…]\s+)По (перше|друге|третє)(?=,)/gu, (m) => `По-${m[1]}`);
    add(/(?<![\p{L}-])(з|із) (за|під|поміж|понад)(?![\p{L}-])/giu, (m) => (m[2] === m[2].toLowerCase() ? `${m[1]}-${m[2]}` : null));
    add(/\bтому-що\b/giu, () => 'тому що');
    add(/\b(все|усе)(?: ж-|-ж )таки\b/giu, (m) => `${m[1]} ж таки`);
    add(/\b(все|усе) таки\b/giu, (m) => `${m[1]}-таки`);
    add(/(?<![\p{L}-])по ([а-яіїєґ]+(?:ськи|цьки|зьки))(?![\p{L}-])/giu, (m) => (m[1] === m[1].toLowerCase() ? `по-${m[1]}` : null));
    add(/\bпо-троху\b/giu, () => 'потроху');
    add(/(?<=\p{L})їзжа(?=\p{L})/giu, () => 'їжджа');
    add(/інциндент/giu, () => 'інцидент');
    add(/прецендент/giu, () => 'прецедент');
    add(/\bкомпромент(?=ув|ац)/giu, () => 'компромет');
    add(/\bконстант(?=ува)/giu, () => 'констат');
  }),

  rule('UK_TSYA', 'spelling', (ctx) => {
    scan(ctx, /(?<![\p{L}'’ʼ-])(\p{L}{2,})тся\b/giu, (m) => {
      if (!/^\p{Script=Cyrillic}+$/u.test(m[1])) return null;
      const rep = [`${m[1]}ться`];
      if (/[аяиіїую]$/iu.test(m[1])) rep.push(`${m[1]}тися`);
      return { offset: m.index, length: m[0].length, rep, msg: MSG.tsya };
    });
  }),

  tableRule('UK_NE_DIESLOVO', 'spelling', [[new RegExp(`\\bне(${NE_VERBS})\\b`, 'giu'), (m) => `не ${m[1]}`, MSG.ne]]),

  rule('UK_GRAMATYKA', 'grammar', (ctx) => {
    const tail = (m, rep) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [rep], msg: MSG.gram });
    scan(ctx, new RegExp(`\\bзгідно (${Object.keys(ZGIDNO).join('|')})\\b`, 'giu'), (m) => tail(m, ZGIDNO[m[1].toLowerCase()]));
    scan(ctx, /\bдякую (вас|тебе)\b/giu, (m) => tail(m, matchCase(m[1], m[1].toLowerCase() === 'вас' ? 'вам' : 'тобі')));
    scan(ctx, /\bсам(?:ий|а|е|і|ого|ому|ої|у|им|их|ими) (кращ|гірш|більш|менш)(\p{L}+)/giu, (m) => ({ offset: m.index, length: m[0].length, rep: [matchCase(m[0], `най${m[1]}${m[2]}`)], msg: MSG.gram }));
    scan(ctx, /\bбільш ((?:кращ|гірш|вищ|нижч|дешевш|дорожч|швидш|сильніш|розумніш)\p{L}+)/giu, (m) => ({ offset: m.index, length: m[0].length, rep: [matchCase(m[0], m[1])], msg: MSG.gram }));
    scan(ctx, /\bпо приїзду\b/giu, (m) => ({ offset: m.index, length: m[0].length, rep: [matchCase(m[0], 'після приїзду')], msg: MSG.gram }));
  }),

  rule('UK_DVA', 'grammar', (ctx) => {
    scan(ctx, new RegExp(`\\b(?:два|три|чотири) (${Object.keys(DVA).join('|')})\\b`, 'giu'), (m) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [DVA[m[1].toLowerCase()]], msg: MSG.dva }));
  }),

  rule('UK_KOMA_SHCHO', 'punctuation', (ctx) => {
    scan(ctx, new RegExp(`\\b(?:${SAY}) що(?= (?!завгодно|попало|й|ж|б|би|і|є|до)\\p{L})`, 'giu'), (m) => commaAt(m.index + m[0].length - 3, MSG.shcho));
    scan(ctx, new RegExp(`\\b(?:${WISH}) (щоби|щоб)(?= \\p{L})`, 'giu'), (m) => commaAt(m.index + m[0].length - m[1].length - 1, MSG.shcho));
  }),

  rule('UK_KOMA_ALE', 'punctuation', (ctx) => {
    scan(ctx, /(?<=[\p{L}\p{N}»”")]) але(?= [\p{L}«„"])/gu, (m) => {
      if (/(?:^|[^\p{L}])(?:і|й|та|а|сполучник|сполучника|слово|слова)$/iu.test(textBefore(ctx.text, m.index, 12))) return null;
      return commaAt(m.index, MSG.ale);
    });
  }),

  tableRule('UK_CHYSLO', 'typography', [[/(?<=\d)-(ими|ого|ому|ий|ій|ої|их|им)\b/giu, (m) => `-${ORD[m[1].toLowerCase()]}`, MSG.chyslo]]),

  rule('UK_MISIATS', 'grammar', (ctx) => {
    const hit = (m) => (/^\p{Lu}\p{Ll}+$/u.test(m[1]) ? { offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [m[1].toLowerCase()], msg: MSG.mis, autofix: true } : null);
    scan(ctx, new RegExp(`\\b(?:у|в|з|із|до|від|на|за|по|після|наприкінці|початку|кінці|середині|протягом) (${MONTH_RE})\\b`, 'giu'), hit);
    scan(ctx, new RegExp(`\\b(?:у|в|до|з|із|від|на|по|щодо|кожного|кожної|кожну) (${DAY_RE})\\b`, 'giu'), hit);
  }),

  rule('UK_TYRE', 'typography', (ctx) => {
    scan(ctx, /(?<=[\p{L}»”")]) - (?=[\p{L}«„"])/gu, (m) => ({ offset: m.index, length: 3, rep: [' — '], msg: MSG.tyre, pr: 2.5 }));
    scan(ctx, /(?<![\d-])(\d{4})-(\d{4})(?=\s?(?:рр\.|роки|років|роках|рокам|роками)(?!\p{L}))/gu, (m) => ({ offset: m.index, length: m[0].length, rep: [`${m[1]}–${m[2]}`, `${m[1]}—${m[2]}`], msg: MSG.range, pr: 2.5 }));
  }),

  rule('UK_LAPKY', 'style', (ctx) => {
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

  // pr: 4 — слова на кшталт «слідуючий» відсутні у словнику; порада правила має переважати над загальною орфографічною позначкою
  rule('UK_SURZHYK', 'style', (ctx) => {
    for (const [re, fn] of [
      [/\bміроприємство\b/giu, () => 'захід'],
      [new RegExp(`\\bна протязі(?= ${TIME}(?!\\p{L}))`, 'giu'), () => 'протягом'],
      [/\bслідуюч(?=\p{L})/giu, () => 'наступн'],
      [/\bучбов(?=\p{L})/giu, () => 'навчальн'],
      [new RegExp(`\\b(${Object.keys(UCHAST).join('|')}) участь\\b`, 'giu'), (m) => `${UCHAST[m[1].toLowerCase()]} участь`],
      [new RegExp(`\\b(${Object.keys(ZAKL).join('|')}) (договір|угоду|контракт)\\b`, 'giu'), (m) => `${ZAKL[m[1].toLowerCase()]} ${m[2]}`],
      [/\bпо крайній мірі\b/giu, () => 'принаймні'],
      [/\bв кінці[ -]кінців\b/giu, () => 'зрештою'],
      [/\bдобро пожалувати\b/giu, () => 'ласкаво просимо'],
      [/\bдо сих пір\b/giu, () => 'досі'],
      [/\bз тих пір\b/giu, () => 'відтоді'],
      [/\bскоріше всього\b/giu, () => 'найімовірніше'],
      [/\b[ву] любому випадку\b/giu, () => 'у будь-якому разі'],
      [/\bтим не менше\b/giu, () => 'проте'],
      [/\bна днях\b/giu, () => 'днями'],
      [/\b(?:вибачаюсь|вибачаюся|звиняюсь)\b/giu, () => 'перепрошую'],
      [/\bвільн\p{L}+ (ваканс\p{L}+)/giu, (m) => m[1]],
      [/\bпрейскурант цін\b/giu, () => 'прейскурант'],
      [/\b(січні|лютому|березні|квітні|травні|червні|липні|серпні|вересні|жовтні|листопаді|грудні) місяці\b/giu, (m) => m[1]],
    ]) scan(ctx, re, (m) => ({ offset: m.index, length: m[0].length, rep: [matchCase(m[0], fn(m))], msg: MSG.surzh, pr: 4 }));
  }),
];
