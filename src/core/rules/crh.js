// Qırımtatar tili içün qaideler — ERATA içün müstaqil yazılğan (clean-room).
// PACHET MIC, din prudență. Norma urmată: limba literară tătară crimeeană (pe baza dialectului central) în ALFABETUL
// LATIN adoptat în 1992 (a b c ç d e f g ğ h ı i j k l m n ñ o ö p q r s ş t u ü v y z + â), cu ortografia folosită în
// publicațiile curente din Crimeea. Norma este slab standardizată, iar autorul regulilor are încredere limitată în
// detalii: de aceea pachetul se limitează la fapte sigure (alfabet, ñ și q în câteva cuvinte foarte frecvente,
// minuscula la numele lunilor, cratima la sufixele numerelor, ghilimele). Niciuna dintre reguli nu se aplică automat,
// în afară de repararea literelor chirilice rătăcite într-un cuvânt latin. Textul chirilic nu primește reguli proprii.
// Regulile sunt formulate de la zero; nu s-au consultat reguli ori liste din alte corectoare.
import { M, rule, scan } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const crhPack = {
  abbr: L('il s a ş c prof dr dots ak m k'),
  repeatOk: L('pek çoq bir yavaş az tez sıq büyük uzun'),
};

// majuscule ca în turcă: i↔İ, ı↔I
const up = (s) => s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
const low = (s) => s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
function crhCase(orig, repl) {
  if (orig.length > 1 && orig === up(orig) && orig !== low(orig)) return up(repl);
  if (orig[0] && orig[0] === up(orig[0]) && orig[0] !== low(orig[0])) return up(repl[0]) + repl.slice(1);
  return repl;
}
const B = String.raw`(?<![\p{L}\p{M}\p{N}_'’])`;
const E = String.raw`(?![\p{L}\p{M}\p{N}_])`;
const lit = (s) => s.replace(/i/g, '[iİ]').replace(/ı/g, '[ıI]');
const re = (src) => new RegExp(src, 'giu');

const CYR_TO_LAT = { а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', у: 'y', х: 'x', і: 'i', А: 'A', В: 'B', Е: 'E', К: 'K', М: 'M', Н: 'H', О: 'O', Р: 'P', С: 'C', Т: 'T', Х: 'X', У: 'Y', І: 'I' };
const LAT_TO_CYR = Object.fromEntries(Object.entries(CYR_TO_LAT).map(([c, l]) => [l, c]));

// [greșit, corect]
const NG = [['senin', 'seniñ'], ['sizin', 'siziñ'], ['onın', 'onıñ'], ['onun', 'onıñ'], ['olarnın', 'olarnıñ'], ['bugun', 'bugün'], ['için', 'içün'], ['değil', 'degil']];
// [greșit, corect, acceptă sufixe]
const QK = [
  ['yok', 'yoq', 1], ['çok', 'çoq', 1], ['halk', 'halq', 1], ['kız', 'qız', 1], ['kuş', 'quş', 1], ['kış', 'qış', 1], ['akşam', 'aqşam', 1], ['kardaş', 'qardaş', 1], ['toprak', 'topraq', 1], ['kırım', 'qırım', 1],
  ['kadar', 'qadar', 0], ['kara', 'qara', 0], ['kırk', 'qırq', 0], ['uzak', 'uzaq', 0], ['yakın', 'yaqın', 0], ['ayak', 'ayaq', 0],
];
const MONTHS = 'Yanvar|Fevral|Mart|Aprel|Mayıs|İyün|İyül|Avgust|Sentâbr|Oktâbr|Noyabr|Dekabr';
const NUM_SUF = 'ıncı|inci|uncı|ünci|ncı|nci|nde|nda|den|dan|ten|tan|niñ|nıñ|de|da|te|ta|ge|ğa|ke|qa|ni|nı';

export const crhRules = [
  rule('CRH_ELIFBE', 'spelling', (ctx) => {
    // litere chirilice „sosii” într-un cuvânt latin (sau invers)
    scan(ctx, /[\p{L}\p{M}]+/gu, (m) => {
      const w = m[0];
      const lat = w.match(/\p{Script=Latin}/gu) || [];
      const cyr = w.match(/\p{Script=Cyrillic}/gu) || [];
      if (!lat.length || !cyr.length || lat.length === cyr.length || ctx.protectedAt(m.index)) return null;
      const toLatin = lat.length > cyr.length;
      const map = toLatin ? CYR_TO_LAT : LAT_TO_CYR;
      const minority = toLatin ? cyr : lat;
      if (!minority.every((c) => Object.prototype.hasOwnProperty.call(map, c))) return null;
      return {
        offset: m.index,
        length: w.length,
        rep: [w.replace(toLatin ? /\p{Script=Cyrillic}/gu : /\p{Script=Latin}/gu, (c) => map[c])],
        msg: M('Litere chirilice și latine amestecate în același cuvânt', 'Cyrillic and Latin letters mixed in one word', { crh: 'Bir sözde kiril ve latin arifleri qarıştırılğan' }),
        autofix: true,
      };
    });
  }),

  rule('CRH_YAZILIS', 'spelling', (ctx) => {
    for (const [bad, good] of NG) {
      // /i + [ıI] ar potrivi și „i” (kişi ≠ kış): verificăm literele exact, cu regulile turcice de minuscule
      scan(ctx, re(`${B}${lit(bad)}${E}`), (m) => (ctx.protectedAt(m.index) || low(m[0]) !== bad ? null : {
        offset: m.index,
        length: m[0].length,
        rep: [crhCase(m[0], good)],
        msg: M(`În tătara crimeeană se scrie „${good}”`, `In Crimean Tatar the spelling is “${good}”`, { crh: `Qırımtatar tilinde «${good}» yazıla` }),
      }));
    }
  }),

  rule('CRH_Q', 'spelling', (ctx) => {
    for (const [bad, good, suffix] of QK) {
      scan(ctx, re(`${B}${lit(bad)}${suffix ? '(\\p{L}*)' : ''}${E}`), (m) => (ctx.protectedAt(m.index) || !low(m[0]).startsWith(bad) ? null : {
        offset: m.index,
        length: m[0].length,
        rep: [crhCase(m[0], good + low(m[1] || ''))],
        msg: M(`Lângă vocalele posterioare se scrie „q”: „${good}”`, `Next to back vowels the letter is “q”: “${good}”`, { crh: `Qalın sozuqlarnıñ yanında «q» yazıla: «${good}»` }),
      }));
    }
  }),

  rule('CRH_AY_ADI', 'grammar', (ctx) => {
    // „18 Mayıs” → „18 mayıs”: numele lunilor se scriu cu literă mică
    scan(ctx, new RegExp(`(?<=(?<![\\p{L}\\p{N}])\\d{1,2} )(${MONTHS})(\\p{L}*)${E}`, 'gu'), (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [low(m[0][0]) + m[0].slice(1)],
      msg: M('Numele lunilor se scriu cu literă mică', 'Month names are written in lower case', { crh: 'Ay adları kiçik arifnen yazıla' }),
    }));
  }),

  rule('CRH_SAN_YALGAMA', 'punctuation', (ctx) => {
    scan(ctx, new RegExp(`(?<![\\p{L}\\p{N}.,:/#_-])(\\d+)['’]?(${NUM_SUF})(?![\\p{L}\\p{M}\\p{N}'’])`, 'gu'), (m) => {
      if (ctx.protectedAt(m.index)) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [`${m[1]}-${m[2]}`],
        msg: M('Sufixul adăugat unui număr scris cu cifre se leagă prin cratimă (18-nde)', 'A suffix added to a numeral written in digits is joined with a hyphen (18-nde)', { crh: 'Raqamnen yazılğan sayığa yalğama defisnen qoşula (18-nde)' }),
      };
    });
  }),

  rule('CRH_TIRNAQ', 'typography', (ctx) => {
    // sugestie de stil: ghilimelele obișnuite sunt «…»
    if (!/\p{L}/u.test(ctx.text)) return;
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"') idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    const msg = M('Ghilimelele obișnuite în tătara crimeeană sunt «…»', 'The usual Crimean Tatar quotation marks are «…»', { crh: 'Qırımtatar tilinde tırnaq işaretleri — «…»' });
    for (let k = 0; k < idx.length; k += 2) {
      ctx.add({ offset: idx[k], length: 1, rep: ['«'], msg, pr: 2.1 });
      ctx.add({ offset: idx[k + 1], length: 1, rep: ['»'], msg, pr: 2.1 });
    }
  }),
];
