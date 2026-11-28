// Türkçe kurallar — ERATA için özgün olarak yazılmıştır (clean-room).
// Norma urmată: ortografia Türk Dil Kurumu (Yazım Kılavuzu, ediția curentă). Regulile sunt formulate de la zero,
// din cunoașterea normei; nu s-au consultat și nu s-au copiat reguli ori liste din alte corectoare.
// Atenție la majuscule: în turcă i↔İ și ı↔I, deci nu folosim matchCase/tableRule din util.js, ci variante proprii.
import { M, rule, scan, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const trPack = {
  abbr: L('vb vs vd dr prof doç yrd av sn sok cad mah apt bkz örn krş yy no tel hz alb yzb bnb gen tic ltd şti çev haz ank ist'),
  // ikilemeler (reduplicări legitime): „çok çok”, „yavaş yavaş”, „güle güle”
  repeatOk: L('çok yavaş güle bile tek ağır sık uzun bol koşa öyle şöyle böyle iyi zaman ayrı teker tatlı derin sıcak büyük küçük hafif kat sıra bir iki üç dört beş on kara sarı gide ince kısa usul ufak dalga adım hızlı ne kim az haydi evet hayır yok var vah'),
};

// ---- majuscule/minuscule turcești ----
const trUpper = (s) => s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
const trLower = (s) => s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
function trCase(orig, repl) {
  if (orig.length > 1 && orig === trUpper(orig) && orig !== trLower(orig)) return trUpper(repl);
  if (orig[0] && orig[0] === trUpper(orig[0]) && orig[0] !== trLower(orig[0])) return trUpper(repl[0]) + repl.slice(1);
  return repl;
}
// limite de cuvânt (apostroful ține de cuvânt: „Ankara'da”)
const B = String.raw`(?<![\p{L}\p{M}\p{N}_'’])`;
const E = String.raw`(?![\p{L}\p{M}\p{N}_])`;
// literal → regex insensibil la majuscule și pentru perechile turcești i/İ, ı/I
const lit = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/i/g, '[iİ]').replace(/ı/g, '[ıI]');
const re = (src) => new RegExp(src, 'giu');

/** Tabel: [regex, (m) => înlocuire | null, mesaj, safe?] — păstrează forma majusculelor după regulile turcești. */
function trTable(id, cat, table) {
  return rule(id, cat, (ctx) => {
    for (const [pattern, repl, msg, safe] of table) {
      scan(ctx, pattern, (m) => {
        if (ctx.protectedAt(m.index)) return null;
        const r = repl(m);
        if (r == null) return null;
        return { offset: m.index, length: m[0].length, rep: [trCase(m[0], r)], msg, autofix: !!safe };
      });
    }
  });
}

// ---- 1. forme greșite notorii (rădăcină + sufixe) ----
// [greșit, corect, excepție (lookahead negativ) opțională]
const STEMS = [
  ['yalnış', 'yanlış'], ['yanlız', 'yalnız'], ['herkez', 'herkes'], ['şöför', 'şoför'], ['kirbit', 'kibrit'], ['kiprik', 'kirpik'],
  ['eksoz', 'egzoz'], ['egsoz', 'egzoz'], ['orjinal', 'orijinal'], ['proğram', 'program'], ['süpriz', 'sürpriz'], ['sarmısak', 'sarımsak'],
  ['ünvan', 'unvan'], ['şemşiye', 'şemsiye'], ['müsade', 'müsaade', 'me'], ['mahçup', 'mahcup'], ['laboratuar', 'laboratuvar'],
  ['klavuz', 'kılavuz'], ['pantalon', 'pantolon'], ['insiyatif', 'inisiyatif'], ['entellektüel', 'entelektüel'], ['döküman', 'doküman'],
  ['antreman', 'antrenman'], ['fasülye', 'fasulye'], ['kollej', 'kolej'], ['parelel', 'paralel'], ['penbe', 'pembe'], ['tenefüs', 'teneffüs'],
  ['traş', 'tıraş'], ['zerafet', 'zarafet'], ['kıravat', 'kravat'], ['ızdırap', 'ıstırap'], ['dinazor', 'dinozor'], ['asvalt', 'asfalt'],
  ['sandöviç', 'sandviç'], ['aşşağı', 'aşağı'], ['şarz', 'şarj'], ['rasgele', 'rastgele'], ['mataryal', 'materyal'],
];
// doar cuvântul exact (sufixele ar cere altă armonie vocalică)
const EXACT = [['malesef', 'maalesef'], ['mütevazi', 'mütevazı'], ['meyva', 'meyve'], ['aferim', 'aferin'], ['çünki', 'çünkü'], ['ukte', 'ukde']];
const spellMsg = (right) => M(`Formă greșită; corect: „${right}”`, `Misspelling; correct form: “${right}”`, { tr: `Yanlış yazım; doğrusu: “${right}”` });

// ---- 2. se scriu separat ----
// [greșit (rădăcină), corect, safe]
const SEPARATE = [
  ['hiçbirşey', 'hiçbir şey', 1], ['herşey', 'her şey', 1], ['birşey', 'bir şey', 1], ['herzaman', 'her zaman', 1], ['hiçbirzaman', 'hiçbir zaman', 1],
  ['hergün', 'her gün', 1], ['birgün', 'bir gün', 0], ['pekçok', 'pek çok', 1], ['hiçkimse', 'hiç kimse', 1], ['birarada', 'bir arada', 1],
  ['herhangibir', 'herhangi bir', 1], ['yanısıra', 'yanı sıra', 1], ['başbaşa', 'baş başa', 1], ['yüzyüze', 'yüz yüze', 1], ['peşpeşe', 'peş peşe', 1],
  ['ardarda', 'art arda', 1], ['birsürü', 'bir sürü', 1], ['herneyse', 'her neyse', 1], ['birdaha', 'bir daha', 1], ['herbir', 'her bir', 1],
  ['ozaman', 'o zaman', 0], ['buarada', 'bu arada', 1], ['birtane', 'bir tane', 1], ['birkere', 'bir kere', 1], ['hernekadar', 'her ne kadar', 1],
  ['aynızamanda', 'aynı zamanda', 1], ['hoşgeld', 'hoş geld', 1], ['hoşçakal', 'hoşça kal', 1], ['şuan', 'şu an', 0],
];
// conjuncția „de/da” lipită de cuvinte care nu pot primi sufixul de locativ
const SEPARATE_EXACT = [
  ['yada', 'ya da', 0], ['yinede', 'yine de', 1], ['genede', 'gene de', 1], ['hemde', 'hem de', 1], ['belkide', 'belki de', 1], ['bazende', 'bazen de', 1], ['ayrıcada', 'ayrıca da', 1],
];
const sepMsg = (right) => M(`Se scrie separat: „${right}”`, `Written as separate words: “${right}”`, { tr: `Ayrı yazılır: “${right}”` });
const joinMsg = (right) => M(`Se scrie într-un cuvânt: „${right}”`, `Written as one word: “${right}”`, { tr: `Bitişik yazılır: “${right}”` });

const QMSG = M('Particula interogativă „mı/mi/mu/mü” se scrie separat de cuvântul dinainte', 'The question particle “mı/mi/mu/mü” is written separately from the preceding word', { tr: 'Soru eki “mı/mi/mu/mü” kendinden önceki kelimeden ayrı yazılır' });
const KIMSG = M('Conjuncția „ki” se scrie separat', 'The conjunction “ki” is written separately', { tr: 'Bağlaç olan “ki” ayrı yazılır' });
const KIJOIN = (w) => M(`Prin tradiție se scrie legat: „${w}”`, `By convention written as one word: “${w}”`, { tr: `Kalıplaşmış olarak bitişik yazılır: “${w}”` });
const APOS = M('Sufixele adăugate numelor proprii și numerelor se despart prin apostrof', 'Suffixes added to proper names and numerals are set off with an apostrophe', { tr: 'Özel adlara ve sayılara getirilen ekler kesme işaretiyle ayrılır' });

const V_NAMES = 'Türkiye|Ankara|Bursa|Antalya|Adana|Konya|Almanya|Fransa|Avrupa|Romanya|Asya|Amerika|İngiltere|Rusya|Suriye|Anadolu|Köstence';
const C_NAMES = 'İstanbul|İzmir|Atatürk|Trabzon|Erzurum|Diyarbakır|Eskişehir|Kıbrıs|Yunanistan|Bükreş|Akdeniz|Karadeniz';
const V_SUF = 'daki|deki|dan|den|da|de|ya|ye|yı|yi|yu|yü|nın|nin|nun|nün|yla|yle';
const C_SUF = 'daki|deki|taki|teki|dan|den|tan|ten|da|de|ta|te|ın|in|un|ün|la|le|a|e|ı|i|u|ü';
const NUM_SUF = 'daki|deki|taki|teki|dan|den|tan|ten|da|de|ta|te|nın|nin|nun|nün|ya|ye|yı|yi|yu|yü|inci|ıncı|uncu|üncü|nci|ncı|ncu|ncü';

const MONTHS = 'ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık';
const TENS = 'on|yirmi|otuz|kırk|elli|altmış|yetmiş|seksen|doksan';
const UNITS = 'bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz';
// „ta” ca adverb de întărire („ta uzaklardan”, „ta ki”) rămâne neatins
const TA_NEXT = /^(?:ki|kendi|o|ora|bura|şura|uzak|öte|eski|ezel|baş|iç|derin|çocuk|en|dip|yukarı|aşağı|karşı|ilk|orta)/u;

const PLEO = M('Pleonasm (anlatım bozukluğu)', 'Redundant expression (pleonasm)', { tr: 'Gereksiz sözcük kullanımı (anlatım bozukluğu)' });
const NARROW = M('Îngustarea vocalei (a/e → ı/i) se scrie doar înaintea sufixului „-yor”', 'Vowel narrowing (a/e → ı/i) is written only before the suffix “-yor”', { tr: 'Ünlü daralması yalnızca “-yor” ekinden önce yazıya geçirilir' });

export const trRules = [
  trTable('TR_YANLIS_YAZIM', 'spelling', [
    ...STEMS.map(([bad, good, not]) => [re(`${B}${lit(bad)}${not ? `(?!${lit(not)})` : ''}(\\p{L}*)${E}`), (m) => good + trLower(m[1]), spellMsg(good), true]),
    ...EXACT.map(([bad, good]) => [re(`${B}${lit(bad)}${E}`), () => good, spellMsg(good), true]),
  ]),

  trTable('TR_AYRI_YAZIM', 'spelling', [
    ...SEPARATE.map(([bad, good, safe]) => [re(`${B}${lit(bad)}(\\p{L}*)${E}`), (m) => good + trLower(m[1]), sepMsg(good), safe]),
    ...SEPARATE_EXACT.map(([bad, good, safe]) => [re(`${B}${lit(bad)}${E}`), () => good, sepMsg(good), safe]),
    [re(`${B}tab[iİ] ?k[iİ]${E}`), () => 'tabii ki', sepMsg('tabii ki'), true],
  ]),

  trTable('TR_BITISIK_YAZIM', 'spelling', [
    [re(`${B}b[iİ]r kaç([ıI](?:n[ıI]|na|nda|ndan)?)?${E}`), (m) => `birkaç${trLower(m[1] || '')}`, joinMsg('birkaç'), false],
    [re(`${B}her hang[iİ]${E}`), () => 'herhangi', joinMsg('herhangi'), true],
    [re(`${B}b[iİ]r az${E}`), () => 'biraz', joinMsg('biraz'), false],
    [re(`${B}h[iİ]ç b[iİ]r(?= (?:şey|zaman|yer|k[iİ]mse|şek[iİ]l|[iİ]nsan|sorun|f[iİ]k[iİ]r|anlam|neden|sebep|fark)\\p{L}*${E})`), () => 'hiçbir', joinMsg('hiçbir'), false],
    [re(`${B}h[iİ]ç (b[iİ]r[iİ](?:s[iİ])?(?:n[iİ]|ne|nde|nden|n[iİ]n|m[iİ]z|n[iİ]z)?)${E}`), (m) => `hiç${trLower(m[1])}`, joinMsg('hiçbiri'), false],
  ]),

  rule('TR_DE_DA', 'grammar', (ctx) => {
    // bağlaç „de/da” nu se asimilează niciodată în „te/ta”: „kitap ta” → „kitap da”
    scan(ctx, /(?<=\p{L}) (te|ta)(?=[ ,.;:!?…]|$)/gu, (m) => {
      const at = m.index + 1;
      if (ctx.protectedAt(at)) return null;
      const prev = textBefore(ctx.text, at, 40);
      if (!/\p{L}$/u.test(prev)) return null;
      if (m[1] === 'ta') {
        if (!/[pçtkfhsş]$/u.test(prev)) return null;
        const next = ctx.text.slice(at + 3, at + 16).toLowerCase();
        if (TA_NEXT.test(next)) return null;
      }
      return {
        offset: at,
        length: 2,
        rep: [m[1] === 'te' ? 'de' : 'da'],
        msg: M('Conjuncția „de/da” nu se scrie niciodată „te/ta”', 'The conjunction “de/da” is never written “te/ta”', { tr: 'Bağlaç olan “de/da” hiçbir zaman “te/ta” biçiminde yazılmaz' }),
      };
    });
  }),

  trTable('TR_SORU_EKI', 'grammar', [
    [re(`${B}(\\p{L}+yor)(mu)(sun|yum|yuz|sunuz|ydu|dur)?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(\\p{L}+acak)(m[ıI])(s[ıI]n|y[ıI]m|y[ıI]z|s[ıI]n[ıI]z|yd[ıI]|d[ıI]r)?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(\\p{L}+ecek)(m[iİ])(s[iİ]n|y[iİ]m|y[iİ]z|s[iİ]n[iİ]z|yd[iİ]|d[iİ]r)?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(\\p{L}+m[ıI]ş)(m[ıI])(s[ıI]n|y[ıI]m|y[ıI]z|s[ıI]n[ıI]z|yd[ıI])?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(\\p{L}+m[iİ]ş)(m[iİ])(s[iİ]n|y[iİ]m|y[iİ]z|s[iİ]n[iİ]z|yd[iİ])?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(\\p{L}+muş)(mu)(sun|yum|yuz|sunuz|ydu)?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(\\p{L}+müş)(mü)(sün|yüm|yüz|sünüz|ydü)?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(var)(m[ıI])(d[ıI]r|yd[ıI])?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(yok|olur)(mu)(dur|ydu)?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
    [re(`${B}(değ[iİ]l|öyle|gerçekten)(m[iİ])(d[iİ]r|yd[iİ]|y[iİ]m|s[iİ]n|y[iİ]z|s[iİ]n[iİ]z)?${E}`), (m) => `${m[1]} ${m[2]}${m[3] || ''}`, QMSG, true],
  ]),

  trTable('TR_KI', 'grammar', [
    [re(`${B}(öyle|demek|yeter|kaldı|em[iİ]n[iİ]m|san[ıI]r[ıI]m|b[iİ]l[iİ]yorum)k[iİ]${E}`), (m) => `${m[1]} ki`, KIMSG, true],
    [re(`${B}(ne yazık)k[iİ]${E}`), (m) => `${m[1]} ki`, KIMSG, true],
    [re(`${B}(\\p{L}+yor(?:um|sun|uz|sunuz|lar)?)k[iİ]${E}`), (m) => `${m[1]} ki`, KIMSG, true],
    [re(`${B}oysa k[iİ]${E}`), () => 'oysaki', KIJOIN('oysaki'), false],
    [re(`${B}madem k[iİ]${E}`), () => 'mademki', KIJOIN('mademki'), false],
    [re(`${B}meğer k[iİ]${E}`), () => 'meğerki', KIJOIN('meğerki'), false],
    [re(`${B}halbu k[iİ]${E}`), () => 'hâlbuki', KIJOIN('hâlbuki'), false],
  ]),

  rule('TR_KESME', 'punctuation', (ctx) => {
    const add = (m) => (ctx.protectedAt(m.index) ? null : { offset: m.index, length: m[0].length, rep: [`${m[1]}'${m[2]}`], msg: APOS, autofix: true });
    // sensibil la majuscule: doar nume proprii scrise cu inițială mare
    scan(ctx, new RegExp(`${B}(${V_NAMES})(${V_SUF})(?![\\p{L}\\p{N}'’])`, 'gu'), add);
    scan(ctx, new RegExp(`${B}(${C_NAMES})(${C_SUF})(?![\\p{L}\\p{N}'’])`, 'gu'), add);
    scan(ctx, new RegExp(`(?<![\\p{L}\\p{N}.,:/#_-])(\\d+)(${NUM_SUF})(?![\\p{L}\\p{N}'’])`, 'gu'), add);
  }),

  rule('TR_AY_BUYUK', 'grammar', (ctx) => {
    // „29 mayıs 1453”: într-o dată precisă numele lunii se scrie cu majusculă
    scan(ctx, new RegExp(`(?<![\\p{L}\\p{N}.,/-])(\\d{1,2}) (${MONTHS}) (\\d{4})(?![\\p{L}\\p{N}])`, 'gu'), (m) => ({
      offset: m.index + m[1].length + 1,
      length: m[2].length,
      rep: [trUpper(m[2][0]) + m[2].slice(1)],
      msg: M('Într-o dată precisă, numele lunii se scrie cu majusculă', 'In a specific date the month name is capitalised', { tr: 'Belirli bir tarih bildiren ay adları büyük harfle başlar' }),
      autofix: true,
    }));
  }),

  rule('TR_YUZDE', 'typography', (ctx) => {
    const msg = M('Semnul % se scrie înaintea numărului, fără spațiu: %25', 'The percent sign goes before the number, without a space: %25', { tr: 'Yüzde işareti sayıdan önce ve bitişik yazılır: %25' });
    scan(ctx, /(?<![\p{L}\p{N}%.,])(\d+(?:[.,]\d+)?)[ \u00a0]?%(?![\p{L}\p{N}%])/gu, (m) => (ctx.protectedAt(m.index) ? null : { offset: m.index, length: m[0].length, rep: [`%${m[1]}`], msg }));
    scan(ctx, /%[ \u00a0]+(?=\d)/gu, (m) => (ctx.protectedAt(m.index) ? null : { offset: m.index, length: m[0].length, rep: ['%'], msg }));
  }),

  trTable('TR_PLEONAZM', 'style', [
    [re(`${B}ger[iİ] [iİ]ade(\\p{L}*)${E}`), (m) => `iade${trLower(m[1])}`, PLEO, false],
    [re(`${B}en (opt[iİ]mum|opt[iİ]mal|m[iİ]n[iİ]mum|maks[iİ]mum)${E}`), (m) => trLower(m[1]), PLEO, false],
    [re(`${B}tekrar yen[iİ]den${E}`), () => 'yeniden', PLEO, false],
    [re(`${B}yen[iİ]den tekrar(?! et| ed)${E}`), () => 'yeniden', PLEO, false],
    [re(`${B}yaya olarak yürü(\\p{L}*)${E}`), (m) => `yürü${trLower(m[1])}`, PLEO, false],
  ]),

  rule('TR_SAYI_AYRI', 'spelling', (ctx) => {
    // „onbeş” → „on beş” (dar „Ondokuz Mayıs Üniversitesi” este nume oficial, iar „kırkikindi” alt cuvânt)
    scan(ctx, re(`${B}(${TENS.split('|').map(lit).join('|')})(${UNITS.split('|').map(lit).join('|')})(?!nd[iİ])(\\p{L}{0,6})${E}`), (m) => {
      if (m[0].startsWith('Ondokuz') || ctx.protectedAt(m.index)) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [`${m[1]} ${m[2]}${m[3]}`],
        msg: M('Numeralele compuse se scriu separat: „on beş”', 'Compound numerals are written as separate words: “on beş”', { tr: 'Sayılar ayrı yazılır: “on beş”' }),
      };
    });
  }),

  trTable('TR_UNLU_DARALMASI', 'spelling', [
    [re(`${B}(\\p{L}+m)[ıI]y(acak\\p{L}*|arak|an(?:lar)?)${E}`), (m) => `${m[1]}ay${trLower(m[2])}`, NARROW, false],
    [re(`${B}(\\p{L}+m)[iİ]y(ecek\\p{L}*|erek|en(?:ler)?)${E}`), (m) => `${m[1]}ey${trLower(m[2])}`, NARROW, false],
    [re(`${B}(başl|anl|ağl|topl|haz[ıI]rl|kutl|hat[ıI]rl|oyn)[ıI]y(acak\\p{L}*|arak|an(?:lar)?)${E}`), (m) => `${m[1]}ay${trLower(m[2])}`, NARROW, false],
    [re(`${B}(söyl|bekl|d[iİ]nl|[iİ]zl|tem[iİ]zl|[iİ]st|gözl)[iİ]y(ecek\\p{L}*|erek|en(?:ler)?)${E}`), (m) => `${m[1]}ey${trLower(m[2])}`, NARROW, false],
  ]),

  rule('TR_KISALTMA', 'punctuation', (ctx) => {
    const msg = (w) => M(`Abrevierea se scrie „${w}”`, `The abbreviation is written “${w}”`, { tr: `Kısaltma “${w}” biçiminde yazılır` });
    scan(ctx, /(?<![\p{L}\p{N}.])v\.([bsd])\.(?![\p{L}\p{N}])/gu, (m) => ({ offset: m.index, length: m[0].length, rep: [`v${m[1]}.`], msg: msg(`v${m[1]}.`), autofix: true }));
    scan(ctx, /(?<![\p{L}\p{N}.'’_-])vb(?![\p{L}\p{N}.'’_-])/gu, (m) => (ctx.protectedAt(m.index) ? null : { offset: m.index, length: 2, rep: ['vb.'], msg: msg('vb.') }));
  }),
];
