// Правила про русиньскый язык (кіріліка), сформулованы самостатно про ERATA (clean-room).
// ПОЗОР — МАЛЫЙ ПАКЕТ: русиньскый язык мать веце кодіфікованых варіант (пряшівска, лемківска, підкарпатьска,
// войводиньска). Правила ідуть за ПРЯШІВСКОВ нормов (кодіфікація 1995, правопис В. Ябура і А. Плїшковой):
// назвы місяців (януар … децембер) і днїв, злучник «же», лабкы „…“. Автор правил не є родженый носитель языка,
// зато пакет обсягує лем факты, котры суть істы: чуджі буквы, малы буквы в назвах місяців і днїв, кому перед
// «же» (по дакількох словесах) і перед «але», стилову пораду про лабкы. Морфолоґія і лексика ся не контролюють.
import { M, rule, scan, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const ruePack = {
  abbr: L('р ч стор проф доц др напр ул тел т.є т.зв'),
  repeatOk: L('но ой ай ха хи ох ах'),
};

// Латиньскы буквы-двойникы в кірілічнім слові.
const HOMO = { a: 'а', c: 'с', e: 'е', i: 'і', o: 'о', p: 'р', x: 'х', y: 'у', A: 'А', B: 'В', C: 'С', E: 'Е', H: 'Н', I: 'І', K: 'К', M: 'М', O: 'О', P: 'Р', T: 'Т', X: 'Х' };

/** Вложіня комы: заміняє медзеру перед словом на «, ». */
const commaAt = (offset, msg) => ({ offset, length: 1, rep: [', '], msg });

const MSG = {
  mix: M('Literă latină într-un cuvânt chirilic', 'Latin letter inside a Cyrillic word', { rue: 'Латиньска буква в кірілічнім слові' }),
  e: M('Litera „э” nu există în alfabetul rusin', 'The letter “э” is not part of the Rusyn alphabet', { rue: 'Буквы «э» в русиньскій азбуцї не є' }),
  zhe: M('Virgulă înainte de „же”', 'Comma required before “же”', { rue: 'Перед злучником «же» ся пише кома' }),
  ale: M('Virgulă înainte de „але”', 'Comma required before “але”', { rue: 'Перед «але» ся пише кома' }),
  mis: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { rue: 'Назвы місяців і днїв ся пишуть з малов буквов' }),
  quotes: M('Stil: ghilimelele rusine (norma de Prešov) sunt „…“', 'Style: Rusyn (Prešov standard) uses „…“ quotation marks', { rue: 'Стиль: русиньскы лабкы суть „…“' }),
};

const SAY = 'повів|повіла|повіли|гварить|гварив|гварила|гварили|думам|думаю|знам|знаю|віджу|вірю|чув|чула|написав|написала|казав|казала|каже|мыслю';
const MONTH_RE = '(?:Януар|Фебруар|Марц|Апріл|Юн|Юл|Септембр|Октобр|Новембр|Децембр)(?:а|я|ї|і|у|ю|ом|ём)|Марец|Апріль|Септембер|Октобер|Новембер|Децембер';
const DAY_RE = 'Понед[іїи]л(?:ок|ёк|ьок|ка|ку)|Вівтор(?:ок|ка|ку)|Серед(?:а|у|ы)|Четвер(?:ь|га|гу)|Пятніц(?:я|ю|і)|Субот(?:а|у|ы)|Нед[іїи]л(?:я|ю|і|ї)';

export const rueRules = [
  rule('RUE_LATIN_MIX', 'spelling', (ctx) => {
    for (const w of ctx.words) {
      if (!/[A-Za-z]/.test(w.text) || !/\p{Script=Cyrillic}/u.test(w.text)) continue;
      let pos = w.start;
      for (const part of w.text.split(/(['’ʼ-])/u)) {
        const lat = (part.match(/[A-Za-z]/g) || []).length;
        const cyr = (part.match(/\p{Script=Cyrillic}/gu) || []).length;
        if (lat && cyr >= 2 && cyr > lat && [...part].every((c) => !/[A-Za-z]/.test(c) || HOMO[c])) {
          ctx.add({ offset: pos, length: part.length, rep: [[...part].map((c) => HOMO[c] || c).join('')], msg: MSG.mix, autofix: true });
        }
        pos += part.length;
      }
    }
  }),

  rule('RUE_LITERA_E', 'spelling', (ctx) => {
    const hits = ctx.words.filter((w) => /э/iu.test(w.text) && /^[\p{Script=Cyrillic}'’ʼ-]+$/u.test(w.text));
    if (!hits.length || hits.length > 4) return; // веце такых слов — скорше цітат в іншім языку
    for (const w of hits) ctx.add({ offset: w.start, length: w.text.length, rep: [w.text.replace(/э/gu, 'е').replace(/Э/gu, 'Е')], msg: MSG.e });
  }),

  rule('RUE_KOMA_ZHE', 'punctuation', (ctx) => {
    scan(ctx, new RegExp(`\\b(?:${SAY}) же(?= \\p{L})`, 'giu'), (m) => commaAt(m.index + m[0].length - 3, MSG.zhe));
  }),

  rule('RUE_KOMA_ALE', 'punctuation', (ctx) => {
    scan(ctx, /(?<=[\p{L}\p{N}»“”")]) але(?= [\p{L}«„"])/gu, (m) => {
      if (/(?:^|[^\p{L}])(?:і|а|слово|злучник)$/iu.test(textBefore(ctx.text, m.index, 12))) return null;
      return commaAt(m.index, MSG.ale);
    });
  }),

  rule('RUE_MISIATS', 'grammar', (ctx) => {
    const hit = (m) => (/^\p{Lu}\p{Ll}+$/u.test(m[1]) ? { offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: [m[1].toLowerCase()], msg: MSG.mis, autofix: true } : null);
    scan(ctx, new RegExp(`(?<![\\p{L}\\p{N}])(?:\\d{1,2}\\.?|в|у|до|од|з|на|по|місяць|місяцю|місяця) (${MONTH_RE})\\b`, 'giu'), hit);
    scan(ctx, new RegExp(`\\b(?:в|у|до|од|на|по) (${DAY_RE})\\b`, 'giu'), hit);
  }),

  rule('RUE_LABKY', 'style', (ctx) => {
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
];
