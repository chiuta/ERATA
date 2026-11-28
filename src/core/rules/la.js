// Regulae linguae Latinae, pro ERATA de integro scriptae (clean-room: ex grammatica scholari conceptae,
// nullis aliorum emendatorum regulis vel indicibus adhibitis).
// NORMA: orthographia classica scholaris, qualis in editionibus hodiernis usitata est (ae/oe plene scriptae,
// «mihi», «nihil», «caelum»). Formae mediaevales et ligaturae NON sunt errores: tantum ut stilus notantur.
// Variantes u/v et i/j utraeque accipiuntur (de his nulla regula monet; vide TWEAKS.la in engine.js),
// signa quantitatis (ā, ă) neglegentur. Fasciculus consulto parvus est: sola facta certa.
import { M, rule, scan, tableRule } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));
const LA = (ro, en, la) => M(ro, en, { la });

const unlig = (w) => w.replace(/æ/g, 'ae').replace(/Æ/g, 'Ae').replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').replace(/ǽ/g, 'ae').replace(/ë/g, 'e');

/** Forma classica vocabuli mediaevaliter scripti (vel idem vocabulum, si nulla regula convenit). */
function classical(w) {
  for (const [re, fix] of MEDIA) {
    re.lastIndex = 0;
    const m = re.exec(w);
    if (m && m[0].length === w.length) return caseOf(w, fix(m));
  }
  return w;
}

export const laPack = {
  abbr: L('etc cf sc i.e e.g a.d a.c p.c n.b q.e.d ibid op cit id vid v.g cap lib fol saec s.d a.u.c kal non eid cos imp'),
  repeatOk: L('et non tam quam iam aut vel sic'),
  /** Ligaturae (æ, œ) et diaeresis (aër, poëta) pro variantibus accipiuntur. */
  altSpell(w, spell) {
    const v = unlig(w);
    if (v !== w && spell(v)) return true;
    const c = classical(v);
    return c !== v && spell(c);
  },
};

const B = '(?<![\\p{L}\\p{N}])';
const E = '(?![\\p{L}\\p{N}])';
// desinentiae adiectivorum primae et secundae declinationis
const AD12 = 'us|a|um|i|ae|o|am|os|as|is|orum|arum|e';
// desinentiae comparativi
const COMP = 'or|oris|ori|orem|ore|ores|orum|oribus|us|ora';
const caseOf = (orig, repl) => (orig[0] !== orig[0].toLowerCase() ? repl[0].toUpperCase() + repl.slice(1) : repl);

const SUPERL = [
  ['bon', 'optim'],
  ['mal', 'pessim'],
  ['magn', 'maxim'],
  ['par[vu]', 'minim'],
  ['mult', 'plurim'],
];
const SUPERL_LIM = [
  ['facil', 'facillim'],
  ['difficil', 'difficillim'],
  ['simil', 'simillim'],
  ['dissimil', 'dissimillim'],
  ['humil', 'humillim'],
  ['gracil', 'gracillim'],
];
const SUPERL_RIM = [
  ['pulcher', 'pulcherrim'],
  ['pulchr', 'pulcherrim'],
  ['miser', 'miserrim'],
  ['acr', 'acerrim'],
  ['acer', 'acerrim'],
  ['celer', 'celerrim'],
  ['liber', 'liberrim'],
  ['asper', 'asperrim'],
  ['nigr', 'nigerrim'],
];
const COMP_IRR = { bon: ['melior', 'melius'], mal: ['peior', 'peius'], magn: ['maior', 'maius'], parv: ['minor', 'minus'] };

// scripturae mediaevales vel hypercorrectae → forma classica: [exemplar, emendatio, nuntius]
const MEDIA = [
  [new RegExp(`${B}michi${E}`, 'giu'), () => 'mihi', LA('Grafie medievală; forma clasică: «mihi»', 'Medieval spelling; classical form: “mihi”', 'Scriptura mediaevalis; classice «mihi»')],
  [new RegExp(`${B}nichil(o|i|um)?${E}`, 'giu'), (m) => `nihil${m[1] || ''}`, LA('Grafie medievală; forma clasică: «nihil»', 'Medieval spelling; classical form: “nihil”', 'Scriptura mediaevalis; classice «nihil»')],
  [new RegExp(`${B}hec${E}`, 'giu'), () => 'haec', LA('Grafie medievală; forma clasică: «haec»', 'Medieval spelling; classical form: “haec”', 'Scriptura mediaevalis; classice «haec»')],
  [new RegExp(`${B}sepe${E}`, 'giu'), () => 'saepe', LA('Grafie medievală; forma clasică: «saepe»', 'Medieval spelling; classical form: “saepe”', 'Scriptura mediaevalis; classice «saepe»')],
  [new RegExp(`${B}coel(um|i|o|is|orum|os|est\\p{L}+)${E}`, 'giu'), (m) => `cael${m[1]}`, LA('Forma clasică: «caelum»', 'Classical form: “caelum”', 'Classice «caelum» scribitur')],
  [new RegExp(`${B}foemin(\\p{L}+)${E}`, 'giu'), (m) => `femin${m[1]}`, LA('Forma clasică: «femina»', 'Classical form: “femina”', 'Classice «femina» scribitur')],
  [new RegExp(`${B}coen(a|ae|am|as|is|arum|o|are|at|ant|avit)${E}`, 'giu'), (m) => `cen${m[1]}`, LA('Forma clasică: «cena»', 'Classical form: “cena”', 'Classice «cena» scribitur')],
  [new RegExp(`${B}moest(\\p{L}+)${E}`, 'giu'), (m) => `maest${m[1]}`, LA('Forma clasică: «maestus»', 'Classical form: “maestus”', 'Classice «maestus» scribitur')],
  [new RegExp(`${B}(?:lachrym|lacrym|lachrim)(\\p{L}+)${E}`, 'giu'), (m) => `lacrim${m[1]}`, LA('Forma clasică: «lacrima»', 'Classical form: “lacrima”', 'Classice «lacrima» scribitur')],
  [new RegExp(`${B}sylv(\\p{L}+)${E}`, 'giu'), (m) => `silv${m[1]}`, LA('Forma clasică: «silva»', 'Classical form: “silva”', 'Classice «silva» scribitur')],
  [new RegExp(`${B}(?:author|autor)(\\p{L}*)${E}`, 'giu'), (m) => `auctor${m[1]}`, LA('Forma clasică: «auctor»', 'Classical form: “auctor”', 'Classice «auctor» scribitur')],
  [new RegExp(`${B}charitat(\\p{L}+)${E}`, 'giu'), (m) => `caritat${m[1]}`, LA('Forma clasică: «caritas»', 'Classical form: “caritas”', 'Classice «caritas» scribitur')],
  [new RegExp(`${B}charitas${E}`, 'giu'), () => 'caritas', LA('Forma clasică: «caritas»', 'Classical form: “caritas”', 'Classice «caritas» scribitur')],
  [new RegExp(`${B}quum${E}`, 'giu'), () => 'cum', LA('Grafie arhaizantă; forma uzuală: «cum»', 'Archaising spelling; usual form: “cum”', 'Scriptura obsoleta; hodie «cum» scribitur')],
  [new RegExp(`${B}eciam${E}`, 'giu'), () => 'etiam', LA('Grafie medievală; forma clasică: «etiam»', 'Medieval spelling; classical form: “etiam”', 'Scriptura mediaevalis; classice «etiam»')],
  [new RegExp(`${B}pocius${E}`, 'giu'), () => 'potius', LA('Grafie medievală; forma clasică: «potius»', 'Medieval spelling; classical form: “potius”', 'Scriptura mediaevalis; classice «potius»')],
  [new RegExp(`${B}tercia(\\p{L}*)${E}|${B}terci(us|um|i|o|os|is)${E}`, 'giu'), (m) => (m[2] ? `terti${m[2]}` : `tertia${m[1] || ''}`), LA('Grafie medievală; forma clasică: «tertius»', 'Medieval spelling; classical form: “tertius”', 'Scriptura mediaevalis; classice «tertius»')],
];

export const laRules = [
  // «que» non est vocabulum per se: aut encliticum (-que) aut scriptura mediaevalis pro «quae»
  rule('LA_ENCLITICA_QUE', 'grammar', (ctx) => {
    scan(ctx, new RegExp(`(?<!\\p{L})(\\p{L}{2,})([ \\-])que${E}`, 'gu'), (m) => {
      if (ctx.protectedAt(m.index)) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: m[2] === '-' ? [`${m[1]}que`] : [`${m[1]}que`, `${m[1]} quae`],
        msg: LA('«que» nu este cuvânt de sine stătător: enclitic (-que) sau «quae»', '“que” is not a separate word: enclitic (-que) or “quae”', '«que» per se non stat: aut encliticum (-que) aut «quae» scribendum'),
      };
    });
  }),

  // gradus comparationis irregulares
  rule('LA_COMPARATIO', 'grammar', (ctx) => {
    const msg = LA('Grad de comparație neregulat', 'Irregular degree of comparison', 'Gradus comparationis irregularis');
    for (const [stem, good] of [...SUPERL, ...SUPERL_LIM, ...SUPERL_RIM]) {
      scan(ctx, new RegExp(`${B}${stem}issim(${AD12})${E}`, 'giu'), (m) => ({ offset: m.index, length: m[0].length, rep: [caseOf(m[0], good + m[1])], msg }));
    }
    scan(ctx, new RegExp(`${B}(bon|mal|magn|par[vu])i(${COMP})${E}`, 'giu'), (m) => {
      const [masc, neut] = COMP_IRR[m[1].toLowerCase().replace('paru', 'parv')];
      const end = m[2].toLowerCase();
      // «magnior» → «maior», «bonioris» → «melioris», «bonius» → «melius»
      const fixed = end === 'us' ? neut : masc.slice(0, -2) + end;
      return { offset: m.index, length: m[0].length, rep: [caseOf(m[0], fixed)], msg };
    });
  }),

  // casus pronominum post praepositiones (sola exempla certa)
  rule('LA_PRAEPOSITIO', 'grammar', (ctx) => {
    const acc = { ego: 'me', mihi: 'me', tu: 'te', tibi: 'te', nobis: 'nos', vobis: 'vos', uobis: 'uos' };
    scan(ctx, new RegExp(`${B}(ad|apud|propter|ob) (ego|mihi|tu|tibi|nobis|vobis|uobis)${E}`, 'giu'), (m) => ({
      offset: m.index + m[1].length + 1,
      length: m[2].length,
      rep: [acc[m[2].toLowerCase()]],
      msg: LA(`Prepoziția «${m[1].toLowerCase()}» cere acuzativul`, `The preposition “${m[1].toLowerCase()}” takes the accusative`, `Praepositio «${m[1].toLowerCase()}» accusativum regit`),
    }));
    const abl = { ego: 'me', mihi: 'me', tu: 'te', tibi: 'te', eum: 'eo', eam: 'ea', eos: 'eis', eas: 'eis', nos: 'nobis', vos: 'vobis', uos: 'uobis' };
    scan(ctx, new RegExp(`${B}(sine|ab|de|ex) (ego|mihi|tu|tibi|eum|eam|eos|eas|nos|vos|uos)${E}`, 'giu'), (m) => ({
      offset: m.index + m[1].length + 1,
      length: m[2].length,
      rep: [abl[m[2].toLowerCase()]],
      msg: LA(`Prepoziția «${m[1].toLowerCase()}» cere ablativul`, `The preposition “${m[1].toLowerCase()}” takes the ablative`, `Praepositio «${m[1].toLowerCase()}» ablativum regit`),
    }));
  }),

  // scripturae mediaevales vel hypercorrectae → forma classica (stilus, non error)
  tableRule('LA_ORTHOGRAPHIA_MEDIA', 'style', MEDIA),

  // ligaturae æ, œ: in editionibus hodiernis solvuntur (stilus)
  rule('LA_LIGATURA', 'style', (ctx) => {
    for (const w of ctx.words) {
      if (!/[æœÆŒ]/.test(w.text)) continue;
      const allCaps = w.text.length > 1 && w.text === w.text.toUpperCase();
      const v = allCaps ? w.text.replace(/Æ/g, 'AE').replace(/Œ/g, 'OE') : unlig(w.text);
      ctx.add({
        offset: w.start,
        length: w.text.length,
        rep: [v],
        msg: LA('Ligatura se scrie de regulă desfăcut: «ae», «oe»', 'Ligatures are normally written out: “ae”, “oe”', 'Ligaturae hodie solvi solent: «ae», «oe»'),
      });
    }
  }),
];
