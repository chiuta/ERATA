// Reguli pentru limba rromani (vlax, alfabet latin), redactate original pentru ERATA (clean-room).
//
// NORMA URMATĂ: rromani are o normă slab unificată. Am luat ca reper alfabetul comun adoptat la Congresul al IV-lea
// al Uniunii Rromani Internaționale (Varșovia, 1990), folosit în școala din România: ś ć ź ʒ, rr, x, ǎ/ě/ǒ, aspiratele
// ph th kh ćh și literele postpoziționale q, θ, ç (manqe, manθe, mança). În paralel circulă curent grafia „pan-vlax”
// cu č š ž (čhavo, šukar) și r simplu (rom), care NU este tratată ca greșeală.
// Pachet MIC, strict pe fapte sigure:
//  • trei reguli de CONSECVENȚĂ în interiorul aceluiași paragraf (amestec ś/š, rr/r, postpoziții q θ ç / k t s):
//    se semnalează doar varianta minoritară, niciodată o grafie folosită consecvent;
//  • două reguli de gramatică valabile în toate dialectele vlax: copula după pronume personal și
//    articolul masculin „o” înaintea unor substantive feminine la singular.
// Lăsate deoparte: majuscule, ghilimele, topică, forme verbale și lexic dialectal (kalderaš / lovari / gurbet diferă).
import { M, rule, scan, matchCase } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const rmyPack = {
  abbr: L('dr prof nr vol pag ex e.a'),
  repeatOk: L('but'),
};

const isCap = (w) => w[0] !== w[0].toLowerCase();

const TO_COMMON = { š: 'ś', č: 'ć', ž: 'ź', Š: 'Ś', Č: 'Ć', Ž: 'Ź' };
const TO_CARON = { ś: 'š', ć: 'č', ź: 'ž', Ś: 'Š', Ć: 'Č', Ź: 'Ž', ʒ: 'dž', Ʒ: 'Dž' };
const toCommon = (w) => w.replace(/dž/g, 'ʒ').replace(/D[žŽ]/g, 'Ʒ').replace(/[ščžŠČŽ]/g, (c) => TO_COMMON[c]);
const toCaron = (w) => w.replace(/[śćźŚĆŹʒƷ]/g, (c) => TO_CARON[c]);

// rrom / rom și derivatele sigure (nu „Roma” cu majusculă: poate fi orașul)
const ROM = /^(r{1,2})(om(?:a|ni|n[ǎj]a?|an[oieǐ]|anes|es[\p{L}]*|en[\p{L}]*)?)$/iu;

// forme pronominale cu postpoziție: grafie fonetică → litere postpoziționale
const POSTPOS = {
  tuke: 'tuqe', leske: 'lesqe', lake: 'laqe', peske: 'pesqe', amenge: 'amenqe', tumenge: 'tumenqe', lenge: 'lenqe',
  mande: 'manθe', tute: 'tuθe', leste: 'lesθe', late: 'laθe', peste: 'pesθe', amende: 'amenθe', tumende: 'tumenθe', lende: 'lenθe',
  mandar: 'manθar', tutar: 'tuθar', lestar: 'lesθar', latar: 'laθar', pestar: 'pesθar', amendar: 'amenθar', tumendar: 'tumenθar', lendar: 'lenθar',
  manca: 'mança', tusa: 'tuça', lesa: 'leça', lasa: 'laça', pesa: 'peça', amenca: 'amença', tumenca: 'tumença', lenca: 'lença',
};
const POSTPOS_MARK = /\p{L}(?:q[eoi]|θ(?:e|ar)|ça)(?![\p{L}\p{M}])/u;

const COORD = L('thaj haj taj aj ta vaj vi nići niči');

export const rmyRules = [
  // 1. Amestec de alfabete: ś ć ź (alfabetul comun) și š č ž în același paragraf
  rule('RMY_ALFABET_AMESTECAT', 'spelling', (ctx) => {
    let common = 0;
    let caron = 0;
    for (const w of ctx.words) {
      if (/[śćź]/iu.test(w.text)) common++;
      if (/[ščž]/iu.test(w.text)) caron++;
    }
    if (!common || !caron || common === caron) return;
    const toC = common > caron;
    const msg = toC
      ? M('Amestec de alfabete: restul textului folosește ś ć ź', 'Mixed alphabets: the rest of the text uses ś ć ź', { rmy: 'Hamime alfabetură: o teksto xramosarel ś ć ź' })
      : M('Amestec de alfabete: restul textului folosește š č ž', 'Mixed alphabets: the rest of the text uses š č ž', { rmy: 'Hamime alfabetură: o teksto xramosarel š č ž' });
    for (const w of ctx.words) {
      if (isCap(w.text) || ctx.protectedAt(w.start)) continue; // nume proprii (Šaban, Timișoara) rămân neatinse
      if (!(toC ? /[ščž]/u : /[śćźʒ]/u).test(w.text)) continue;
      if (!toC && !/[śćź]/u.test(w.text)) continue;
      ctx.add({ offset: w.start, length: w.text.length, rep: [toC ? toCommon(w.text) : toCaron(w.text)], msg });
    }
  }),

  // 2. Amestec rrom / rom în același paragraf
  rule('RMY_RR_AMESTECAT', 'spelling', (ctx) => {
    const hits = [];
    let rr = 0;
    let r = 0;
    for (const w of ctx.words) {
      if (w.text === 'Roma') continue;
      const m = ROM.exec(w.text);
      if (!m) continue;
      const dbl = m[1].length === 2;
      if (dbl) rr++;
      else r++;
      hits.push({ w, dbl, m });
    }
    if (!rr || !r || rr === r) return;
    const toRR = rr > r;
    const msg = toRR
      ? M('Grafie inconsecventă: restul textului scrie „rrom” cu rr', 'Inconsistent spelling: the rest of the text writes “rrom” with rr', { rmy: 'O teksto xramosarel „rrom” duje r-ença' })
      : M('Grafie inconsecventă: restul textului scrie „rom” cu un singur r', 'Inconsistent spelling: the rest of the text writes “rom” with a single r', { rmy: 'O teksto xramosarel „rom” jekhe r-esa' });
    for (const { w, dbl, m } of hits) {
      if (dbl === toRR) continue;
      const rep = toRR ? m[1] + (m[1] === 'R' && w.text === w.text.toUpperCase() && w.text.length > 1 ? 'R' : 'r') + m[2] : m[1][0] + m[2];
      ctx.add({ offset: w.start, length: w.text.length, rep: [rep], msg });
    }
  }),

  // 3. Postpoziții: paragraful folosește q θ ç, dar un pronume e scris fonetic (tuke, lende, lesa)
  rule('RMY_POSTPOZITII', 'spelling', (ctx) => {
    if (!POSTPOS_MARK.test(ctx.text)) return;
    for (const w of ctx.words) {
      const k = w.text.toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(POSTPOS, k)) continue;
      const r = matchCase(w.text, POSTPOS[k]);
      ctx.add({
        offset: w.start,
        length: w.text.length,
        rep: [r],
        msg: M(`Textul folosește literele postpoziționale q θ ç: „${r}”`, `The text uses the postpositional letters q θ ç: “${r}”`, { rmy: `O teksto xramosarel q θ ç: „${r}”` }),
      });
    }
  }),

  // 4. Copula după pronume personal (valabil în toate dialectele vlax: me sem/sim/som, tu san, amen sam, tumen san, vov si)
  rule('RMY_COPULA', 'grammar', (ctx) => {
    const msg = (r) => M(`Acord pronume–copulă: „${r}”`, `Pronoun–copula agreement: “${r}”`, { rmy: `O verbo „si” pala o pronombro: „${r}”` });
    const table = [
      [/\b(me) (san)\b/giu, ['sem', 'sim']],
      [/\b(tu) (sem|sim|som)\b/giu, ['san']],
      [/\b(amen|ame) (san|sem|sim|som)\b/giu, ['sam']],
      [/\b(tumen|tume) (sem|sim|som)\b/giu, ['san']],
      [/\b(vov|voj|von) (sem|sim|som)\b/giu, ['si']],
    ];
    for (const [pattern, reps] of table) {
      scan(ctx, pattern, (m) => {
        // „tu thaj me sam”: după o coordonare, verbul se acordă cu întregul grup
        const before = ctx.text.slice(Math.max(0, m.index - 12), m.index).trimEnd();
        const prev = (before.match(/[\p{L}]+$/u) || [''])[0].toLowerCase();
        if (COORD.has(prev) || before.endsWith(',')) return null;
        const o = m.index + m[1].length + 1;
        return { offset: o, length: m[2].length, rep: reps.map((r) => matchCase(m[2], r)), msg: msg(`${m[1]} ${reps[0]}`) };
      });
    }
  }),

  // 5. Articolul masculin „o” înaintea unui substantiv feminin la singular
  rule('RMY_ARTICOL_FEM', 'grammar', (ctx) => {
    scan(ctx, /\b(o) (rr?omni|[ćč]hej|rakli|daj|dej|phen|bori|[ćč]hib|bibi|phuv|jag)\b/giu, (m) => {
      if (/[-'’]$/u.test(ctx.text.slice(0, m.index))) return null; // k-o, anθ-o
      return {
        offset: m.index,
        length: 1,
        rep: [matchCase(m[1], 'e'), matchCase(m[1], 'i')],
        msg: M(`„${m[2]}” este feminin: articolul este „e” sau „i”`, `“${m[2]}” is feminine: the article is “e” or “i”`, { rmy: `„${m[2]}” si ʒuvlikano lav: o artikulo si „e” vaj „i”` }),
      };
    });
  }),
];
