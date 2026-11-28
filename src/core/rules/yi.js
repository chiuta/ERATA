// כּללים פֿאַר ייִדיש — reguli pentru idiș, redactate original pentru ERATA (clean-room).
//
// NORMA URMATĂ: ortografia standard YIVO („תּקנות פֿון ייִדישן אויסלייג”, 1937, cu revizuirile ulterioare):
// alef punctat (אַ, אָ), פֿ/פּ, ייִ, ײַ, cuvintele de origine ebraică-aramaică în grafia lor tradițională.
// Pachet MIC, strict pe fapte sigure. Alegeri făcute din prudență:
//  • Ligaturile Unicode װ ױ ײ față de literele separate וו וי יי: norma YIVO le tratează ca litere unice, dar practica
//    digitală este împărțită (dicționarul livrat folosește litere separate). De aceea NU impunem o convenție,
//    ci semnalăm doar AMESTECUL celor două în același paragraf (minoritatea se aliniază la majoritate).
//  • Textele nepunctate (grafia hasidică/de presă: דאס, האט) sunt o practică reală: lipsa pasekh/komets se
//    semnalează numai în paragrafele care folosesc deja alef punctat (inconsecvență), nu ca abatere în sine.
//  • Dicționarul livrat este nepunctat (פון, יידיש, חבר; numai אַ/אָ): sugestiile cu khirik/melupm (ייִדיש, וווּ) se dau
//    doar în paragrafele care folosesc deja punctarea completă; altfel sugestia rămâne în grafia paragrafului.
//  • Nimic despre gen, caz, topică sau forme dialectale: precizia nu ar fi suficientă fără analiză morfologică.
// Scrierea nu are majuscule; textul se potrivește pe forme descompuse (literă + semn), dar se acceptă și אַ/אָ precompuse.
import { M, rule, scan } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const yiPack = {
  abbr: L('פּראָפֿ פראפ נומ דר ד ה אַ א וו אַז זז ז ר רעד'),
  repeatOk: L('אוי נו שוין זייער זײער אַזוי גאָר טאַקע יאָ ניין'),
};

const PASEKH = '\u05B7';
const KOMETS = '\u05B8';
const HEB = 'א-תװ-ײ\uFB1D-\uFB4F';
// limite de cuvânt care țin cont de semnele combinatorii (\b din util.uni nu le vede)
const B0 = `(?<![${HEB}\\p{M}])`;
const B1 = `(?![${HEB}\\p{M}])`;
const re = (src, flags = 'gu') => new RegExp(src, flags);
const usesLigatures = (ctx) => /[װױײ]/u.test(ctx.text);
/** Aduce o formă scrisă cu litere separate la convenția paragrafului (ligaturi sau nu). */
const conv = (ctx, s) => (usesLigatures(ctx) ? s.replace(/וו/g, 'װ').replace(/וי(?!\u05B4)/g, 'ױ').replace(/יי(?!\u05B4)/g, 'ײ') : s);

// Litere care apar numai în cuvintele de origine ebraică-aramaică (grafie tradițională): acolo וו / יי / וי nu sunt
// digrafele idiș. Plus câteva cuvinte tradiționale fără asemenea litere.
const LOSHN_KOYDESH = /[חת]|ש\u05C2|ב\u05BF|כ\u05BC|[\uFB2B\uFB3B\uFB4A\uFB4C]/u;
const LK_STEMS = /^(?:מיצוו|מצוו|גוי|לוי|עוול|הלוואי|שינוי|עינוי|גילוי|ריבוי|וידוי|ציווי|ליווי|דיין|עניין|בניין|קניין|מעיין)/u;
// Rădăcini idiș sigure cu diftongul „oy” scris וי
const OY_STEMS = /רויס|רויף|רויפ|הויז|הויכ|הויך|הויפ|פרוי|טויזנט|בוים|רויט|גרויס|ברויט|לויפ|קויפ|מויל|רויך|בויך|שוין|קוים|ברויכ|טרויער|זויער|נויט|לויט|שטויב|גלויב/u;
// Paragraful folosește punctarea YIVO completă (khirik, rafe, dagesh)? Altfel sugestiile rămân în grafia paragrafului.
const fullyPointed = (ctx) => /[\u05B4\u05BC\u05BF\uFB1D-\uFB4F]/u.test(ctx.text);
const pt = (ctx, s) => (fullyPointed(ctx) ? s : s.replace(/[\u05B4\u05BC]/gu, ''));
const stripMarks = (w) => w.replace(/\p{M}/gu, '');

/** Digrafele sigure dintr-un cuvânt: [{i, len, rep}] (i relativ la începutul cuvântului). */
function digraphs(word) {
  const out = [];
  if (LOSHN_KOYDESH.test(word) || LK_STEMS.test(stripMarks(word))) return out;
  // וו: exact două (sau ווו + melupm / + י în „וווינ”, „ווויל”, unde primele două sunt tsvey vovn)
  for (const m of word.matchAll(/(?<!ו)וו(?!ו)|(?<!ו)וו(?=ו\u05BC)|(?<!ו)וו(?=וי[נל])/gu)) out.push({ i: m.index, len: 2, rep: 'װ' });
  // יי: nu la început de cuvânt (acolo e y + i: ייִד), nu ייִ, nu pluralul ebraic ־יים
  for (const m of word.matchAll(/(?<=[\p{L}\p{M}])(?<![יײ])יי(?![י\u05B4])(?!ם$)/gu)) out.push({ i: m.index, len: 2, rep: 'ײ' });
  // וי: numai la început după alef mut (אוי…) sau în rădăcini idiș sigure
  const oy = OY_STEMS.test(stripMarks(word));
  for (const m of word.matchAll(/(?<![וװ])וי(?![י\u05B4])/gu)) {
    if (oy || (m.index === 1 && word[0] === 'א')) out.push({ i: m.index, len: 2, rep: 'ױ' });
  }
  for (const m of word.matchAll(/(?<=^וו|[^ו]וו)וי(?=[נל])/gu)) out.push({ i: m.index, len: 2, rep: 'ױ' });
  return out;
}

// Cuvinte foarte frecvente, neambigue, care în ortografia YIVO au obligatoriu alef cu pasekh / komets.
const KOMETS_WORDS = L('דאס וואס האט האב האבן האסט נאך מאל דא יא גאר יאר וואלט אבער זאגן זאגט גאט טאג דארט');
const PASEKH_WORDS = L('אז אלע אלץ דארף מאכן מאכט האנט לאנד גאנץ אזוי באלד דאנק אנדערע');
const POINTED_ALEF = /א[\u05B7\u05B8]|[\uFB2E\uFB2F]/gu;

const FINAL = { כ: 'ך', מ: 'ם', נ: 'ן', צ: 'ץ' };
const MEDIAL = { ך: 'כ', ם: 'מ', ן: 'נ', ץ: 'צ', ף: 'פֿ' };

const yivo = (r) => M(`Ortografia YIVO: ${r}`, `YIVO spelling: ${r}`, { yi: `ייִוואָ־אויסלייג: ${r}` });

export const yiRules = [
  // 1. Amestec de ligaturi și litere separate în același paragraf
  rule('YI_LIGATURN', 'typography', (ctx) => {
    const ligs = [...ctx.text.matchAll(/[װױײ]/gu)];
    if (!ligs.length) return;
    const digs = [];
    for (const w of ctx.words) for (const d of digraphs(w.text)) digs.push({ offset: w.start + d.i, length: d.len, rep: d.rep });
    if (!digs.length) return;
    const msg = M(
      'Amestec de ligaturi (װ ױ ײ) și litere separate (וו וי יי): păstrați o singură convenție',
      'Mixed ligatures (װ ױ ײ) and separate letters (וו וי יי): keep one convention',
      { yi: 'געמישט ליגאַטורן (װ ױ ײ) מיט באַזונדערע אותיות (וו וי יי): האַלט זיך בייַ איין שיטה' },
    );
    if (digs.length <= ligs.length) {
      for (const d of digs) ctx.add({ offset: d.offset, length: d.length, rep: [d.rep], msg });
    } else {
      const SEP = { װ: 'וו', ױ: 'וי', ײ: 'יי' };
      for (const m of ligs) ctx.add({ offset: m.index, length: 1, rep: [SEP[m[0]]], msg });
    }
  }),

  // 2. Inconsecvență de punctare: paragraful folosește אַ/אָ, dar un cuvânt uzual a rămas cu alef nepunctat
  rule('YI_PINTELEKH', 'spelling', (ctx) => {
    if ((ctx.text.match(POINTED_ALEF) || []).length < 2) return;
    const msg = M(
      'Textul folosește alef punctat (אַ, אָ); aici lipsește pasekh/komets',
      'The text uses pointed alef (אַ, אָ); the pasekh/komets is missing here',
      { yi: 'אין טעקסט שטייט אַלף מיט פּינטלעך (אַ, אָ); דאָ פֿעלט דער פּתח אָדער קמץ' },
    );
    for (const w of ctx.words) {
      const t = w.text;
      const prev = ctx.text[w.start - 1] || '';
      const next = ctx.text[w.end] || '';
      if (t === 'א') {
        // articolul „אַ”: literă izolată urmată de spațiu și de un cuvânt; nu enumerări (א. / א) / א׳)
        if (/["'׳״.(־-]/u.test(prev) || !/^ [א-תװ-ײ]{2}/u.test(ctx.text.slice(w.end, w.end + 3))) continue;
        ctx.add({ offset: w.start, length: 1, rep: ['א' + PASEKH], msg });
        continue;
      }
      if (/["'׳״]/u.test(next)) continue;
      const key = t.replace(/װ/g, 'וו');
      const mark = KOMETS_WORDS.has(key) ? KOMETS : PASEKH_WORDS.has(key) ? PASEKH : null;
      if (!mark) continue;
      const i = t.indexOf('א');
      ctx.add({ offset: w.start, length: t.length, rep: [t.slice(0, i + 1) + mark + t.slice(i + 1)], msg });
    }
  }),

  // 3. Litere finale: כ מ נ צ la sfârșit de cuvânt → ך ם ן ץ; formă finală în interiorul cuvântului
  rule('YI_SOF_OYS', 'spelling', (ctx) => {
    scan(ctx, re(`(?<=[${HEB}\\p{M}])([כמנצ])${B1}`), (m) => {
      const next = ctx.text[m.index + 1] || '';
      if (/["'׳״־-]/u.test(next)) return null; // abrevieri: מ׳, וכ׳, נ״ך
      const w = ctx.text.slice(Math.max(0, m.index - 12), m.index + 1).match(/[\p{L}\p{M}"'׳״]+$/u)[0];
      if (/["'׳״]/u.test(w)) return null; // ראשי־תיבות
      if (next === '.' && stripMarks(w).length <= 3) return null; // abrevieri cu punct: נומ.
      return {
        offset: m.index,
        length: 1,
        rep: [FINAL[m[1]]],
        msg: M('La sfârșit de cuvânt se scrie litera finală (ך ם ן ץ)', 'Word-final position takes the final letter form (ך ם ן ץ)', { yi: 'סוף וואָרט שרייַבט מען דעם שלאָס־אות (ך ם ן ץ)' }),
        autofix: true,
      };
    });
    scan(ctx, re(`([ךםןףץ])(?=[א-תװ-ײ])`), (m) => ({
      offset: m.index,
      length: 1,
      rep: [MEDIAL[m[1]]],
      msg: M('Forma finală a literei apare numai la sfârșit de cuvânt', 'The final letter form occurs only at the end of a word', { yi: 'אַ שלאָס־אות שטייט נאָר סוף וואָרט' }),
    }));
  }),

  // 4. Cratimă ASCII între litere ebraice → makef
  rule('YI_MAKEF', 'typography', (ctx) => {
    scan(ctx, re(`(?<=[${HEB}\\p{M}])-(?=[${HEB}])`), (m) => {
      if (ctx.protectedAt(m.index)) return null;
      return {
        offset: m.index,
        length: 1,
        rep: ['־'],
        msg: M('Între litere ebraice se folosește makef (־), nu cratima', 'Between Hebrew letters use the makef (־), not a hyphen', { yi: 'צווישן ייִדישע אותיות שרייַבט מען אַ מקף (־), ניט קיין בינדשטריך' }),
      };
    });
  }),

  // 5. Forme notorii în afara normei YIVO (grafii vechi, „daytshmerish”, אידיש)
  rule('YI_OYSLEYG', 'spelling', (ctx) => {
    const add = (m, r) => ({ offset: m.index, length: m[0].length, rep: [r], msg: yivo(r) });
    // אידיש, איד, אידן → ייִדיש, ייִד, ייִדן
    scan(ctx, re(`${B0}איד(ן|יש[${HEB}\\p{M}]*)?${B1}`), (m) => add(m, pt(ctx, 'ייִד' + (m[1] || ''))));
    // יידיש / ײדיש fără khirik → ייִדיש (numai dacă paragraful folosește punctarea completă; altfel e grafia nepunctată curentă)
    scan(ctx, re(`${B0}(?:יי|ײ)ד(ן|ל|יש[${HEB}\\p{M}]*)?${B1}`), (m) => (fullyPointed(ctx) ? add(m, 'ייִד' + (m[1] || '')) : null));
    // וואו → װוּ / וווּ ; וואוי → װױ / וווי (nu în cuvinte ebraice ca צוואות), numai în paragrafe cu punctare completă
    scan(ctx, re(`(וו|װ)או(י(?!\u05B4))?(?!ת)`), (m) => {
      if (!fullyPointed(ctx)) return null; // în grafia nepunctată „וואו” este forma curentă (alef despărțitor)
      const lig = m[1] === 'װ';
      return add(m, m[1] + (m[2] ? (lig ? 'ױ' : 'וי') : 'ו\u05BC'));
    });
    // h mut „daytshmerish”
    const H = [
      [`יא${KOMETS}?הר(ן|ע)?`, (m) => 'יאָר' + (m[1] || '')],
      ['זעהר', () => 'זייער'],
      ['מעהר', () => 'מער'],
      ['זעהן', () => 'זען'],
      ['געהן', () => 'גיין'],
      ['שטעהן', () => 'שטיין'],
      ['נעהמען', () => 'נעמען'],
      // alef mut după yud (grafie veche)
      ['דיא', () => 'די'],
      ['זיא', () => 'זי'],
      ['(?:וו|װ)יא', () => 'ווי'],
      // „ie” german
      ['(?:וו|װ)יעדער', () => 'ווידער'],
      ['פ\u05BFיעל', () => 'פ\u05BFיל'],
      ['ליעב(ע|ער|ן|ט)?', (m) => 'ליב' + (m[1] || '')],
    ];
    for (const [src, fn] of H) scan(ctx, re(`${B0}${src}${B1}`), (m) => add(m, conv(ctx, fn(m))));
  }),

  // 6. Articolul nehotărât: אַן înaintea unei vocale (cuvânt care începe cu א sau ע)
  rule('YI_AN', 'grammar', (ctx) => {
    scan(ctx, re(`${B0}(?<!["'׳״־-])(?:א${PASEKH}|\uFB2E)(?= [אע\uFB2E\uFB2F]\\p{M}*[${HEB}])`), (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [m[0] + 'ן'],
      msg: M('Înaintea unei vocale articolul este „אַן”', 'Before a vowel the indefinite article is “אַן”', { yi: 'פֿאַר אַ וואָקאַל שרייַבט מען „אַן“, ניט „אַ“' }),
      autofix: true,
    }));
  }),
];
