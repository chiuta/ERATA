// Reguloj por Esperanto, originale verkitaj por ERATA (clean-room: formulitaj el la kono de la Fundamenta
// gramatiko kaj de la kutima norma uzo, sen konsulti regulojn aŭ listojn de aliaj korektiloj).
// Normo: Fundamento de Esperanto + oficialaj aldonoj de la Akademio; la x-sistemo (cx, gx, …, ux) estas
// akceptata de la literumilo kiel surogata skribo kaj nur proponata por konverto.
import { M, rule, scan, tableRule, wordBefore, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));
const EO = (ro, en, eo) => M(ro, en, { eo });

const X_MAP = { c: 'ĉ', g: 'ĝ', h: 'ĥ', j: 'ĵ', s: 'ŝ', u: 'ŭ', C: 'Ĉ', G: 'Ĝ', H: 'Ĥ', J: 'Ĵ', S: 'Ŝ', U: 'Ŭ' };
const X_RE = /([cghjs])x|(?<=[ae])(u)x/giu;
const fromX = (w) => w.replace(X_RE, (m, a, b) => X_MAP[a || b]);

export const eoPack = {
  abbr: L('ktp k.t.p t.e i.a k.a k.s ekz d-ro s-ro s-ino f-ino n-ro prof bv tel vd pĝ vol eld red'),
  repeatOk: L('ne tre pli jes nu ho'),
  /** x-sistemo: «cxiuj», «ankaux» estas akceptataj, se la supersigna formo estas ĝusta. */
  altSpell(w, spell) {
    const v = fromX(w);
    return v !== w && spell(v);
  },
};

const B = '(?<![\\p{L}\\p{N}\'’\\-])'; // vortkomenco
const E = '(?![\\p{L}\\p{N}\'’\\-])'; // vortfino

// prepozicioj, post kiuj neniam staras akuzativo (nek direkta, nek mezura)
const PREP_NOM = '[Aa]l|[Dd]e|[Dd]a|[Ee]l|[Ĝĝ]is|[Kk]un|[Pp]ri|[Pp]ro|[Pp]er|[Ll]aŭ|[Mm]algraŭ';
// vortoj, post kiuj adjektivo + substantivo certe formas unu grupon
const DETERMINILOJ = L(
  'la al de da el en sur sub super ĉe ĉirkaŭ kun sen por pro per pri tra trans inter antaŭ post apud kontraŭ laŭ malgraŭ ekster ĝis dum ' +
    'mia via lia ŝia ĝia nia ilia sia miaj viaj liaj ŝiaj ĝiaj niaj iliaj siaj mian vian lian ŝian ĝian nian ilian sian miajn viajn liajn ŝiajn ĝiajn niajn iliajn siajn ' +
    'tiu tiuj tiun tiujn ĉiu ĉiuj ĉiun ĉiujn iu iuj iun iujn neniu neniun kiu kiuj kiun kiujn unu du tri kvar kvin ses sep ok naŭ dek cent mil tre pli plej tro',
);
const NE_SUBSTANTIVO = /^(?:pro|(?:t|k|ĉ|nen)?io)$/i;
const MEZURO = /^(?:tag|hor|semajn|monat|jar|minut|sekund|moment|temp|metr|kilometr|centimetr|foj|nokt|vesper|maten|jarcent|kilogram|paŝ|mejl|tut|kelk|mult|long)/i;

const SUPER_AU = 'ankau|antau|hodiau|morgau|hierau|preskau|almenau|anstatau|baldau|kontrau|malgrau|apenau|adiau|kvazau|ankorau|lau';

export const eoRules = [
  rule('EO_X_SISTEMO', 'typography', (ctx) => {
    for (const w of ctx.words) {
      const t = w.text;
      if (!/x/i.test(t) || ctx.protectedAt(w.start)) continue;
      X_RE.lastIndex = 0;
      if (!X_RE.test(t)) continue;
      X_RE.lastIndex = 0;
      if (t.length > 2 && t === t.toUpperCase()) continue; // siglo (AUX, …)
      const v = fromX(t);
      if (/[xqwy]/i.test(v)) continue; // fremda vorto
      const cap = t[0] !== t[0].toLowerCase();
      // fremdaj nomoj kiel «Bordeaux»: majuskla vorto, kies sola x-kombino estas fina «ux»
      if (cap && t.length > 3 && !/[cghjs]x/i.test(t)) continue;
      ctx.add({
        offset: w.start,
        length: t.length,
        rep: [v],
        msg: EO('Sistemul x: folosiți literele cu semn diacritic (ĉ, ĝ, ĥ, ĵ, ŝ, ŭ)', 'X-system: use the proper accented letters (ĉ, ĝ, ĥ, ĵ, ŝ, ŭ)', 'X-sistemo: uzu la supersignajn literojn (ĉ, ĝ, ĥ, ĵ, ŝ, ŭ)'),
        autofix: true,
      });
    }
  }),

  // forgesitaj supersignoj en vortoj, kiuj sen supersigno ne ekzistas
  tableRule('EO_SUPERSIGNOJ', 'spelling', [
    [new RegExp(`${B}(${SUPER_AU})${E}`, 'giu'), (m) => m[1].slice(0, -1) + 'ŭ', EO('Lipsește semnul scurt: «aŭ»', 'Missing breve: “aŭ”', 'Mankas la hoketo: «aŭ»')],
    [new RegExp(`${B}cirkau${E}`, 'giu'), () => 'ĉirkaŭ', EO('Corect: «ĉirkaŭ»', 'Correct: “ĉirkaŭ”', 'Ĝuste: «ĉirkaŭ»')],
    [new RegExp(`(?:${B}au|(?<=^|[.!?…]\\s+)Au)${E}`, 'gu'), (m) => (m[0] === 'Au' ? 'Aŭ' : 'aŭ'), EO('Conjuncția este «aŭ»', 'The conjunction is “aŭ”', 'La konjunkcio estas «aŭ»')],
    [new RegExp(`(?:${B}cu|(?<=^|[.!?…]\\s+|[«“„"]\\s?)Cu)${E}`, 'gu'), (m) => (m[0] === 'Cu' ? 'Ĉu' : 'ĉu'), EO('Particula interogativă este «ĉu»', 'The question particle is “ĉu”', 'La demanda vorteto estas «ĉu»')],
    [new RegExp(`${B}gi(a?j?n?)${E}`, 'giu'), (m) => `ĝi${m[1]}`, EO('Pronumele este «ĝi»', 'The pronoun is “ĝi”', 'La pronomo estas «ĝi»')],
    [new RegExp(`${B}gis${E}`, 'giu'), () => 'ĝis', EO('Corect: «ĝis»', 'Correct: “ĝis”', 'Ĝuste: «ĝis»')],
    [new RegExp(`${B}ci(u|uj|un|ujn|o|on|am|e|en|el|es|om|al)${E}`, 'giu'), (m) => `ĉi${m[1]}`, EO('Corelativele în «ĉi-» au accent circumflex', 'The “ĉi-” correlatives take a circumflex', 'La tabelvortoj je «ĉi-» havas supersignon')],
    [new RegExp(`${B}car${E}`, 'giu'), () => 'ĉar', EO('Corect: «ĉar»', 'Correct: “ĉar”', 'Ĝuste: «ĉar»')],
    [new RegExp(`${B}ec${E}`, 'giu'), () => 'eĉ', EO('Corect: «eĉ»', 'Correct: “eĉ”', 'Ĝuste: «eĉ»')],
    [new RegExp(`${B}jus${E}`, 'giu'), () => 'ĵus', EO('Corect: «ĵus»', 'Correct: “ĵus”', 'Ĝuste: «ĵus»')],
    [new RegExp(`${B}sajn(as|is|os|us|u|i|e)${E}`, 'giu'), (m) => `ŝajn${m[1]}`, EO('Corect: «ŝajni»', 'Correct: “ŝajni”', 'Ĝuste: «ŝajni»')],
    [new RegExp(`${B}mang(as|is|os|us|u|i|o|on|aĵo|aĵon|aĵoj|aĵojn)${E}`, 'giu'), (m) => `manĝ${m[1]}`, EO('Corect: «manĝi»', 'Correct: “manĝi”', 'Ĝuste: «manĝi»')],
    [new RegExp(`${B}felic(a|aj|an|ajn|e|o|on|as|is|os|ega|ege|igi|igas|igis)${E}`, 'giu'), (m) => `feliĉ${m[1]}`, EO('Corect: «feliĉa»', 'Correct: “feliĉa”', 'Ĝuste: «feliĉa»')],
    [new RegExp(`${B}vojag(as|is|os|us|u|i|o|on|oj|ojn|anto|antoj)${E}`, 'giu'), (m) => `vojaĝ${m[1]}`, EO('Corect: «vojaĝi»', 'Correct: “vojaĝi”', 'Ĝuste: «vojaĝi»')],
    [new RegExp(`${B}cambr(o|on|oj|ojn|e|a)${E}`, 'giu'), (m) => `ĉambr${m[1]}`, EO('Corect: «ĉambro»', 'Correct: “ĉambro”', 'Ĝuste: «ĉambro»')],
    [new RegExp(`${B}sufic(e|a|as|is|os|us)${E}`, 'giu'), (m) => `sufiĉ${m[1]}`, EO('Corect: «sufiĉe»', 'Correct: “sufiĉe”', 'Ĝuste: «sufiĉe»')],
    [new RegExp(`${B}dimanc(o|on|oj|ojn|e|a)${E}`, 'giu'), (m) => `dimanĉ${m[1]}`, EO('Corect: «dimanĉo»', 'Correct: “dimanĉo”', 'Ĝuste: «dimanĉo»')],
    [new RegExp(`${B}(?:jaud|ĵaud|jaŭd)(o|on|oj|ojn|e|a)${E}`, 'giu'), (m) => `ĵaŭd${m[1]}`, EO('Corect: «ĵaŭdo»', 'Correct: “ĵaŭdo”', 'Ĝuste: «ĵaŭdo»')],
  ]),

  rule('EO_PREP_AKUZATIVO', 'grammar', (ctx) => {
    const re = new RegExp(`${B}(${PREP_NOM}) ((?:la |l['’] ?)?)(\\p{Ll}+[oa]j?n(?: \\p{Ll}+[oa]j?n)*)${E}`, 'gu');
    scan(ctx, re, (m) => {
      const start = m.index + m[1].length + 1 + m[2].length;
      const prep = m[1].toLowerCase();
      return {
        offset: start,
        length: m[3].length,
        rep: [m[3].replace(/n(?= |$)/g, '')],
        msg: EO(`După prepoziția «${prep}» nu se folosește acuzativul`, `No accusative after the preposition “${prep}”`, `Post la prepozicio «${prep}» ne staras akuzativo`),
      };
    });
  }),

  rule('EO_ADJ_AKORDO', 'grammar', (ctx) => {
    const re = new RegExp(`${B}(\\p{Ll}{2,}a)(j?)(n?) (\\p{Ll}{2,}o)(j?)(n?)${E}`, 'gu');
    scan(ctx, re, (m) => {
      const [, adj, aj, an, noun, oj, on] = m;
      if (aj === oj && an === on) return null;
      if (/^(?:tra|pra)$/.test(adj) || NE_SUBSTANTIVO.test(noun)) return null;
      const before = textBefore(ctx.text, m.index, 24);
      // «la franca kaj germana lingvoj»: singulara adjektivo en kunordigo antaŭ plurala substantivo
      if (!aj && oj && /(?:\b(?:kaj|aŭ|nek)|,)$/u.test(before)) return null;
      if (!(an && !on)) {
        // nombra malakordo aŭ «-a …-on»: nur post vorto, kiu certe malfermas la saman grupon
        const prev = wordBefore(ctx, m.index);
        if (!prev || prev.end !== m.index - 1 || !DETERMINILOJ.has(prev.text.toLowerCase())) return null;
      }
      // celo: nombro de la substantivo; akuzativo, se unu el la du vortoj ĝin portas
      const n = an || on;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [`${adj}${oj}${n} ${noun}${oj}${n}`],
        msg: EO('Adjectivul se acordă cu substantivul în număr și caz', 'The adjective agrees with its noun in number and case', 'La adjektivo akordiĝas kun sia substantivo laŭ nombro kaj kazo'),
      };
    });
  }),

  rule('EO_NUMERO_PLURALO', 'grammar', (ctx) => {
    const re = new RegExp(`${B}([Dd]u|[Tt]ri|[Kk]var|[Kk]vin|[Ss]es|[Ss]ep|[Nn]aŭ|[Dd]ek|[Cc]ent|[Mm]il|[Aa]mbaŭ|[Kk]elkaj|[Mm]ultaj|[Pp]luraj) (\\p{Ll}{3,}o)(n?)${E}`, 'gu');
    scan(ctx, re, (m) => {
      if (NE_SUBSTANTIVO.test(m[2])) return null;
      const start = m.index + m[1].length + 1;
      return {
        offset: start,
        length: m[2].length + m[3].length,
        rep: [`${m[2]}j${m[3]}`],
        msg: EO('După un numeral mai mare decât unu, substantivul stă la plural', 'After a numeral above one the noun is plural', 'Post numeralo pli granda ol unu la substantivo estas plurala'),
      };
    });
  }),

  rule('EO_DUOBLA_NEO', 'grammar', (ctx) => {
    const re = new RegExp(`${B}([Nn]e) (\\p{Ll}+(?:as|is|os|us|u)) (neni(?:u|o|a|e|am|el|es|om|al)j?n?)${E}`, 'gu');
    scan(ctx, re, (m) => {
      const verb = m[1] === 'Ne' ? m[2][0].toUpperCase() + m[2].slice(1) : m[2];
      return {
        offset: m.index,
        length: m[0].length,
        rep: [`${verb} ${m[3]}`],
        msg: EO('Dublă negație: «ne» + «neni-» dă sens afirmativ', 'Double negation: “ne” + “neni-” yields a positive meaning', 'Duobla neo: «ne» + «neni-» donas jesan sencon'),
      };
    });
  }),

  rule('EO_ESTI_AKUZATIVO', 'grammar', (ctx) => {
    const re = new RegExp(`${B}([Ee]st(?:as|is|os|us|u|i)) (\\p{Ll}{2,}[oa]j?)n(?=[.!?;]|$)`, 'gu');
    scan(ctx, re, (m) => {
      if (MEZURO.test(m[2])) return null;
      const start = m.index + m[1].length + 1;
      return {
        offset: start,
        length: m[2].length + 1,
        rep: [m[2]],
        msg: EO('Numele predicativ după «esti» stă la nominativ', 'The predicate after “esti” stays in the nominative', 'La predikativo post «esti» restas en nominativo'),
      };
    });
  }),

  rule('EO_DA', 'grammar', (ctx) => {
    scan(ctx, new RegExp(`${B}([Mm]ult|[Kk]elk|[Pp]lur)aj(n?) da${E}`, 'gu'), (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: /plur/i.test(m[1]) ? [`${m[1]}aj${m[2]}`] : [`${m[1]}e da`, `${m[1]}aj${m[2]}`],
      msg: EO('«da» nu urmează după un adjectiv: «multe da» sau «multaj»', '“da” does not follow an adjective: “multe da” or “multaj”', '«da» ne sekvas adjektivon: «multe da» aŭ «multaj»'),
    }));
    scan(ctx, new RegExp(`${B}(da) (?=(?:la|l['’]|(?:ĉi )?tiuj?n?)${E})`, 'gu'), (m) => ({
      offset: m.index,
      length: 2,
      rep: ['de'],
      msg: EO('Înaintea unui determinant hotărât se folosește «de», nu «da»', 'Before a definite expression use “de”, not “da”', 'Antaŭ difinita esprimo oni uzas «de», ne «da»'),
    }));
  }),

  tableRule('EO_CI_STREKETO', 'spelling', [
    [new RegExp(`${B}ĉi-(ti(?:u|o|e|a|es|el|am|om)j?n?)${E}`, 'giu'), (m) => `ĉi ${m[1]}`, EO('«ĉi» + corelativ se scrie fără cratimă', '“ĉi” + correlative is written without a hyphen', '«ĉi» apud tabelvorto skribiĝas sen streketo')],
    [new RegExp(`${B}(ti(?:u|o|e|a|es|el|am|om)j?n?)-ĉi${E}`, 'giu'), (m) => `${m[1]} ĉi`, EO('«ĉi» + corelativ se scrie fără cratimă', '“ĉi” + correlative is written without a hyphen', '«ĉi» apud tabelvorto skribiĝas sen streketo')],
  ]),

  tableRule('EO_DANK_AL', 'spelling', [
    [new RegExp(`${B}dank al${E}`, 'giu'), () => 'dank’ al', EO('Forma elidată cere apostrof: «dank’ al»', 'The elided form needs an apostrophe: “dank’ al”', 'La eliziita formo postulas apostrofon: «dank’ al»')],
  ]),

  // neoficialaj «ali-»-tabelvortoj: la vortaro ilin ne konas, do la regulo donas la ĝustan anstataŭaĵon
  tableRule('EO_ALI_KORELATIVOJ', 'spelling', [
    [new RegExp(`${B}aliel${E}`, 'giu'), () => 'alimaniere', EO('Formă neoficială; preferabil «alimaniere»', 'Unofficial form; prefer “alimaniere”', 'Neoficiala formo; prefere «alimaniere»')],
    [new RegExp(`${B}aliam${E}`, 'giu'), () => 'alifoje', EO('Formă neoficială; preferabil «alifoje»', 'Unofficial form; prefer “alifoje”', 'Neoficiala formo; prefere «alifoje»')],
    [new RegExp(`${B}aliu(j?n?)${E}`, 'giu'), (m) => `alia${m[1]}`, EO('Formă neoficială; preferabil «alia»', 'Unofficial form; prefer “alia”', 'Neoficiala formo; prefere «alia»')],
  ]),
];
