// Հայերենի կանոններ — գրված են ինքնուրույն՝ ERATA-ի համար (clean-room).
// Norma urmată: armeana ESTICĂ literară cu ortografia reformată (cea oficială în Republica Armenia: «և», «օ»/«ո»,
// «է»/«ե» după regulile actuale). Ortografia clasică (Mashtots, folosită de armeana vestică și în diaspora) NU este
// tratată: acolo «եւ», «էք» ș.a. sunt corecte. Punctuația: ։ (վերջակետ), . (միջակետ), ՝ (բութ), ՞ ՜ ՛ puse pe vocala accentuată.
// Regulile sunt formulate de la zero, din cunoașterea normei; nu s-au consultat reguli ori liste din alte corectoare.
import { M, rule, scan, textBefore, wordBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const hyPack = {
  abbr: L('թ թթ դ դդ պրն տկն դր պրոֆ հմմտ փող հ մ ա ս փ ք գ'),
  repeatOk: L('շատ հա չէ լավ դե վայ'),
};

const B = String.raw`(?<![\p{L}\p{M}\p{N}_՞՜՛\-])`;
const E = String.raw`(?![\p{L}\p{M}\p{N}_՞՜՛])`;
const ARMENIAN = /\p{Script=Armenian}/u;
/** Ultima literă dinaintea poziției (sărind cifre, spații, semne) este armenească? */
function armBefore(text, pos) {
  const m = /\p{L}(?=[^\p{L}]*$)/u.exec(text.slice(Math.max(0, pos - 40), pos));
  return !!m && ARMENIAN.test(m[0]);
}
/** Păstrează majuscula inițială (fără toUpperCase pe tot cuvântul: «և» nu are majusculă proprie). */
const capLike = (orig, repl) => (orig[0] !== orig[0].toLowerCase() ? repl[0].toUpperCase() + repl.slice(1) : repl);
const onlyFirstCap = (w) => w.slice(1) === w.slice(1).toLowerCase();
const re = (src) => new RegExp(src, 'giu');

// ---- օժանդակ բայ ----
const AUX = { էմ: 'եմ', էնք: 'ենք', էք: 'եք', չէմ: 'չեմ', չէս: 'չես', չէնք: 'չենք', չէք: 'չեք', չէն: 'չեն', եի: 'էի', եիր: 'էիր', եր: 'էր', եինք: 'էինք', եիք: 'էիք', եին: 'էին', չեի: 'չէի', չեիր: 'չէիր', չեր: 'չէր', չեինք: 'չէինք', չեիք: 'չէիք', չեին: 'չէին' };
const AUX_RE = new RegExp(`${B}(${Object.keys(AUX).sort((a, b) => b.length - a.length).join('|')})${E}`, 'gu');

// ---- «եվ» → «և» բառամիջում (միայն հայտնի արմատներ. բարդ բառերում՝ «բարեվարք», «հոգեվարք», «եվ»-ը մնում է) ----
const EV_STEMS = 'որովհետ|թեթ|հետ|ներք|վեր|տեր|անձր|հար|բար(?=եվ(?!արք))|եր|ար(?=եվ(?!առ))|որ|երբ|ձ|թ';

// ---- ուղղագրություն՝ [սխալ արմատ, ճիշտ, միայն ամբողջ բառ, արգելված շարունակություն] ----
const SPELL = [
  ['ամպայման', 'անպայման'], ['ամփողջ', 'ամբողջ'], ['օքն', 'օգն'], ['արթեն', 'արդեն', 1], ['մարթիկ', 'մարդիկ'], ['խնթր', 'խնդր'],
  ['ուղակի', 'ուղղակի'], ['ուղություն', 'ուղղություն'], ['այսոր', 'այսօր'], ['որևե', 'որևէ', 1], ['երբևե', 'երբևէ', 1], ['օվ', 'ով', 1], ['օվքեր', 'ովքեր'],
  ['ոգն', 'օգն'], ['ոգտ', 'օգտ'], ['ոտար', 'օտար'], ['որենք', 'օրենք'], ['որինակ', 'օրինակ'], ['եժան', 'էժան'], ['եկրան', 'էկրան'], ['եներգ', 'էներգ'], ['ելեկտր', 'էլեկտր'],
  ['ուրփաթ', 'ուրբաթ'], ['շափաթ', 'շաբաթ'], ['հինքշաբթի', 'հինգշաբթի'], ['թաքավոր', 'թագավոր'], ['հոքի', 'հոգի'], ['խորուրդ', 'խորհուրդ'], ['յուրաքանչուր', 'յուրաքանչյուր'], ['ինսուն', 'իննսուն'],
  ['շնոր', 'շնորհ', 0, 'հ'], ['աշխար', 'աշխարհ', 0, 'հ'], ['ճանապար', 'ճանապարհ', 0, 'հ'],
];
const spellMsg = (good) => M(`Ortografie: forma corectă este „${good}”`, `Spelling: the correct form is “${good}”`, { hy: `Ճիշտ գրությունը՝ «${good}»` });

// ---- միասին / անջատ ----
const JOIN = [['ի հարկե', 'իհարկե'], ['ոչ ինչ', 'ոչինչ', '-'], ['որպես զի', 'որպեսզի'], ['որով հետև', 'որովհետև']];
const SPLIT = [['ոչմի', 'ոչ մի'], ['ոչոք', 'ոչ ոք'], ['միքանի', 'մի քանի'], ['համենայնդեպս', 'համենայն դեպս'], ['ամենինչ', 'ամեն ինչ']];

const TENS = 'քսան|երեսուն|քառասուն|հիսուն|վաթսուն|յոթանասուն|ութսուն|իննսուն';
const UNITS = 'մեկ|երկու|երեք|չորս|հինգ|վեց|յոթ|ութ|ինը|ինն';
const NUM_SUF = 'ականներ(?:ը|ի|ին|ից|ում)?|ական|ամյակ(?:ը|ի|ին)?|ամյա|երորդ|րորդ|րդ|ին|ից|ում|ով|ի|ը|ն';

const MONTHS = 'Հունվար|Փետրվար|Մարտ|Ապրիլ|Մայիս|Հունիս|Հուլիս|Օգոստոս|Սեպտեմբեր|Հոկտեմբեր|Նոյեմբեր|Դեկտեմբեր';
const DAYS = 'Երկուշաբթի|Երեքշաբթի|Չորեքշաբթի|Հինգշաբթի|Ուրբաթ|Շաբաթ|Կիրակի';
// տոների անուններ, որոնք գրվում են մեծատառով («Մարտի 8», «Մայիսի 28»)
const HOLIDAYS = L('Մարտ:8 Ապրիլ:7 Ապրիլ:24 Մայիս:1 Մայիս:9 Մայիս:28 Հուլիս:5 Սեպտեմբեր:1 Սեպտեմբեր:2 Սեպտեմբեր:21 Դեկտեմբեր:7 Հունվար:6 Հունվար:28');

const VOWELS = 'աեէըիոօև';

export const hyRules = [
  rule('HY_VERJAKET', 'punctuation', (ctx) => {
    const msg = M('Propoziția armenească se încheie cu „։” (verjaket)', 'An Armenian sentence ends with “։” (verjaket)', { hy: 'Նախադասությունն ավարտվում է վերջակետով (։)' });
    // լատինական «:» նախադասության վերջում (մեծատառից առաջ կամ պարբերության վերջում)
    scan(ctx, /(?<=[\p{Script=Armenian}»)՞՜՛]):(?=\s+[\p{Lu}\d]|\s*$)/gu, (m) => {
      if (ctx.protectedAt(m.index)) return null;
      // «Հասցե: Երևան» տիպի պիտակներ (մեկ-երկու բառ)՝ չենք նշում
      const seg = ctx.text.slice(0, m.index).split(/[։:]/u).pop();
      if ((seg.match(/[\p{L}\p{N}]+/gu) || []).length < 3) return null;
      return { offset: m.index, length: 1, rep: ['։'], msg };
    });
    // «.» պարբերության վերջում (հայերենում «.»-ը միջակետ է)
    scan(ctx, /(?<=\p{Script=Armenian})\.(?=\s*$)/gu, (m) => {
      if (ctx.protectedAt(m.index)) return null;
      const w = /\p{L}+$/u.exec(ctx.text.slice(Math.max(0, m.index - 24), m.index));
      if (!w || w[0].length < 2 || hyPack.abbr.has(w[0].toLowerCase())) return null;
      if (/\.\p{L}+$/u.test(ctx.text.slice(Math.max(0, m.index - 24), m.index))) return null; // «մ.թ.ա.»
      return { offset: m.index, length: 1, rep: ['։'], msg };
    });
  }),

  rule('HY_OTAR_KETADRUTYUN', 'punctuation', (ctx) => {
    const Q = M('În armeană semnul întrebării (՞) se pune pe vocala accentuată a cuvântului, iar propoziția se încheie cu „։”', 'In Armenian the question mark (՞) goes on the stressed vowel of the questioned word and the sentence ends with “։”', { hy: 'Հարցական նշանը (՞) դրվում է հարցվող բառի շեշտված ձայնավորի վրա, իսկ նախադասությունն ավարտվում է վերջակետով (։)' });
    const X = M('În armeană semnul exclamării (՜) se pune pe vocala accentuată a cuvântului, iar propoziția se încheie cu „։”', 'In Armenian the exclamation mark (՜) goes on the stressed vowel of the word and the sentence ends with “։”', { hy: 'Բացականչական նշանը (՜) դրվում է բառի շեշտված ձայնավորի վրա, իսկ նախադասությունն ավարտվում է վերջակետով (։)' });
    const S = M('Armeana nu folosește „;”; rolul lui îl are punctul (mijaket)', 'Armenian has no “;”; the mid-sentence stop is the dot (mijaket)', { hy: 'Հայերենում «;» նշան չկա. գործածվում է միջակետը (.)' });
    scan(ctx, /(?<=[\p{L}\p{N}»)՞՜՛])(?:[?!]+|;)/gu, (m) => {
      if (ctx.protectedAt(m.index) || !armBefore(ctx.text, m.index)) return null;
      if (m[0] === ';') return { offset: m.index, length: 1, rep: ['.'], msg: S };
      const next = ctx.text[m.index + m[0].length];
      return { offset: m.index, length: m[0].length, rep: [next === '։' ? '' : '։'], msg: m[0][0] === '?' ? Q : X };
    });
  }),

  rule('HY_BACATNER', 'typography', (ctx) => {
    const msg = M('Fără spațiu înaintea semnelor „։” și „՝”, cu spațiu după ele', 'No space before “։” and “՝”, one space after them', { hy: 'Կետադրական նշանից առաջ բացատ չի դրվում, նշանից հետո՝ դրվում է' });
    scan(ctx, /(?<=[\p{L}\p{N}»)՞՜՛])[  ]+([։՝])/gu, (m) => ({ offset: m.index, length: m[0].length, rep: [m[1]], msg, autofix: true }));
    scan(ctx, /(?<=\p{L})([։՝])(?=[\p{L}«])/gu, (m) => ({ offset: m.index, length: 1, rep: [`${m[1]} `], msg, autofix: true }));
  }),

  rule('HY_NSHAN_DIRQ', 'punctuation', (ctx) => {
    // «ինչու՞» → «ինչո՞ւ», «ես՞» → «ե՞ս». նշանը դրվում է ձայնավոր տառից անմիջապես հետո
    scan(ctx, /(?<=\p{L})[՞՜՛]/gu, (m) => {
      const t = ctx.text;
      const i = m.index;
      if (!ARMENIAN.test(t[i - 1]) || VOWELS.includes(t[i - 1].toLowerCase())) return null;
      let a = i;
      while (a > 0 && /[\p{L}՞՜՛]/u.test(t[a - 1])) a--;
      let b = i + 1;
      while (b < t.length && /[\p{L}՞՜՛]/u.test(t[b])) b++;
      const bare = t.slice(a, i) + t.slice(i + 1, b);
      const rep = [];
      if (!/[՞՜՛]/u.test(bare)) {
        const low = bare.toLowerCase();
        let k = -1;
        for (let j = 0; j < low.length; j++) if ('աեէիոօև'.includes(low[j])) k = j;
        if (k < 0) k = low.lastIndexOf('ը');
        if (k >= 0) rep.push(bare.slice(0, k + 1) + m[0] + bare.slice(k + 1));
      }
      return {
        offset: a,
        length: b - a,
        rep,
        msg: M('Semnul se pune imediat după vocala accentuată (de ex. «ինչո՞ւ»)', 'The mark is placed right after the stressed vowel (e.g. «ինչո՞ւ»)', { hy: 'Նշանը դրվում է շեշտված ձայնավորի վրա (օր.՝ «ինչո՞ւ»)' }),
      };
    });
  }),

  rule('HY_OZHANDAK', 'spelling', (ctx) => {
    const msg = (good) => M(`Verbul auxiliar se scrie „${good}”`, `The auxiliary verb is spelled “${good}”`, { hy: `Օժանդակ բայը գրվում է «${good}»` });
    scan(ctx, AUX_RE, (m) => (ctx.protectedAt(m.index) ? null : { offset: m.index, length: m[0].length, rep: [AUX[m[1]]], msg: msg(AUX[m[1]]), autofix: m[1] !== 'էք' && m[1] !== 'եր' }));
    // «նա ուսանող ե» → «է»
    scan(ctx, /(?<=\p{Script=Armenian} )ե(?=[ ։,՝]|$)/gu, (m) => ({ offset: m.index, length: 1, rep: ['է'], msg: msg('է') }));
  }),

  rule('HY_EV', 'spelling', (ctx) => {
    const mid = M('În ortografia reformată se scrie „և” (nu „եվ”)', 'Reformed orthography writes “և” (not “եվ”)', { hy: 'Բառամիջում և որպես շաղկապ գրվում է «և»' });
    scan(ctx, new RegExp(`${B}եվ${E}`, 'gu'), (m) => ({ offset: m.index, length: 2, rep: ['և'], msg: mid, autofix: true }));
    scan(ctx, new RegExp(`${B}(?:${EV_STEMS})(եվ)`, 'giu'), (m) => {
      if (m[1] !== 'եվ' || ctx.protectedAt(m.index)) return null; // «ԵՐԵՎԱՆ» (մեծատառերով) ճիշտ է
      return { offset: m.index + m[0].length - 2, length: 2, rep: ['և'], msg: mid, autofix: true };
    });
    scan(ctx, /(?<=^|։\s{1,3})և(?=\s)/gu, (m) => ({
      offset: m.index,
      length: 1,
      rep: ['Եվ'],
      msg: M('La început de propoziție se scrie „Եվ”', 'At the start of a sentence write “Եվ”', { hy: 'Նախադասության սկզբում գրվում է «Եվ»' }),
      autofix: true,
    }));
  }),

  rule('HY_UGHGHAGRUTYUN', 'spelling', (ctx) => {
    for (const [bad, good, exact, not] of SPELL) {
      scan(ctx, re(`${B}${bad}${not ? `(?!${not})` : ''}${exact ? '' : '(\\p{L}*)'}${E}`), (m) => {
        if (ctx.protectedAt(m.index) || !onlyFirstCap(m[0])) return null;
        return { offset: m.index, length: m[0].length, rep: [capLike(m[0], good + (m[1] || ''))], msg: spellMsg(good), autofix: true };
      });
    }
  }),

  rule('HY_MIASIN_ANJAT', 'spelling', (ctx) => {
    for (const [bad, good, not] of JOIN) {
      scan(ctx, re(`${B}${bad}${E}${not ? `(?!${not})` : ''}`), (m) => (onlyFirstCap(m[0]) ? { offset: m.index, length: m[0].length, rep: [capLike(m[0], good)], msg: M(`Se scrie într-un cuvânt: „${good}”`, `Written as one word: “${good}”`, { hy: `Գրվում է միասին՝ «${good}»` }) } : null));
    }
    for (const [bad, good] of SPLIT) {
      scan(ctx, re(`${B}${bad}${E}`), (m) => (onlyFirstCap(m[0]) ? { offset: m.index, length: m[0].length, rep: [capLike(m[0], good)], msg: M(`Se scrie separat: „${good}”`, `Written as separate words: “${good}”`, { hy: `Գրվում է անջատ՝ «${good}»` }), autofix: true } : null));
    }
  }),

  rule('HY_TVAKAN', 'spelling', (ctx) => {
    scan(ctx, re(`${B}(${TENS}) (${UNITS})((?:ը|ն|ի|ին|ից|ով|երորդ|րորդ|ական|ամյա)?)${E}`), (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [m[1] + m[2] + m[3]],
      msg: M('Numeralele compuse până la 99 se scriu într-un cuvânt (de ex. «քսանմեկ»)', 'Compound numerals up to 99 are written as one word (e.g. «քսանմեկ»)', { hy: 'Մինչև 99 բաղադրյալ թվականները գրվում են միասին (օր.՝ «քսանմեկ»)' }),
    }));
  }),

  rule('HY_TIV_VERJ', 'punctuation', (ctx) => {
    scan(ctx, new RegExp(`(?<![\\p{L}\\p{N}.,:/#_-])(\\d+)(${NUM_SUF})(?![\\p{L}\\p{M}\\p{N}])`, 'gu'), (m) => {
      if (ctx.protectedAt(m.index)) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [`${m[1]}-${m[2]}`],
        msg: M('Terminația adăugată unui număr scris cu cifre se leagă prin cratimă (de ex. «5-ին»)', 'An ending added to a numeral written in digits is joined with a hyphen (e.g. «5-ին»)', { hy: 'Թվանշանին կցվող վերջավորությունը գրվում է գծիկով (օր.՝ «5-ին»)' }),
        autofix: true,
      };
    });
  }),

  rule('HY_AMIS_OR', 'grammar', (ctx) => {
    const msg = M('Numele lunilor și ale zilelor săptămânii se scriu cu literă mică', 'Names of months and weekdays are written in lower case', { hy: 'Ամիսների և շաբաթվա օրերի անունները գրվում են փոքրատառով' });
    scan(ctx, new RegExp(`${B}(${MONTHS}|${DAYS})(ին|ից|ում|ով|վա|ի|ը|ն)?${E}`, 'gu'), (m) => {
      if (ctx.protectedAt(m.index)) return null;
      const before = textBefore(ctx.text, m.index);
      if (!before || /[։:.․…!?«"“”—–(\[]$/u.test(before)) return null; // նախադասության սկիզբ
      if (m[0] === 'Մարտին') return null; // անձնանուն
      const after = ctx.text.slice(m.index + m[0].length, m.index + m[0].length + 4);
      const day = /^ (\d{1,2})(?!\d)/u.exec(after);
      if (day && HOLIDAYS.has(`${m[1]}:${day[1]}`)) return null;
      if (m[1] === 'Օգոստոս' && !day && !/\d$/u.test(before)) return null; // Օգոստոս կայսր
      const prev = wordBefore(ctx, m.index);
      if (prev && /^(?:Ավագ|Մեծ|Սուրբ)$/u.test(prev.text)) return null; // «Ավագ Ուրբաթ»
      return { offset: m.index, length: m[0].length, rep: [m[0][0].toLowerCase() + m[0].slice(1)], msg };
    });
  }),

  rule('HY_CHAKERT', 'typography', (ctx) => {
    // sugestie de stil: ghilimelele armenești sunt «…»
    if (!ARMENIAN.test(ctx.text)) return;
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"') idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    const msg = M('Ghilimelele armenești sunt «…»', 'Armenian quotation marks are «…»', { hy: 'Հայերենի չակերտներն են «…»' });
    for (let k = 0; k < idx.length; k += 2) {
      ctx.add({ offset: idx[k], length: 1, rep: ['«'], msg, pr: 2.1 });
      ctx.add({ offset: idx[k + 1], length: 1, rep: ['»'], msg, pr: 2.1 });
    }
  }),

  rule('HY_GERADRAKAN', 'style', (ctx) => {
    scan(ctx, re(`${B}ամենա(\\p{L}{2,}ագույն\\p{L}*)${E}`), (m) => (onlyFirstCap(m[0]) ? {
      offset: m.index,
      length: m[0].length,
      rep: [capLike(m[0], m[1])],
      pr: 4, // forma dublă lipsește din dicționar: sugestia de stil trebuie să aibă întâietate față de alarma ortografică
      msg: M('Superlativ dublu: ajunge forma în „-ագույն”', 'Double superlative: the “-ագույն” form is enough', { hy: 'Կրկնակի գերադրական. բավական է «-ագույն» ձևը' }),
    } : null));
  }),
];
