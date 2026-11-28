// Κανόνες για τα νέα ελληνικά — γραμμένοι πρωτότυπα για το ERATA (clean-room).
// Norma urmată: greaca modernă standard (κοινή νεοελληνική) în sistemul monotonic (1982), după gramatica școlară
// (Νεοελληνική Γραμματική, tradiția Triantafyllidis). Textele politonice sunt lăsate în pace de regulile de accent.
// Regulile sunt formulate de la zero, din cunoașterea normei; nu s-au consultat reguli ori liste din alte corectoare.
import { M, rule, scan, matchCase, wordBefore, wordAfter } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const elPack = {
  abbr: L('κ κα κκ δρ κλπ λπ κτλ περ βλ σελ σ σσ τηλ αρ αριθ αι χλμ δηλ πρβλ τ τόμ εκ εκατ δισ τρισ χιλ οδ λεωφ πλ κεφ εκδ ό π χ μ β α αγ στρ καθ υπ παρ άρθ σημ μτφρ επιμ στ'),
  // επαναλήψεις (reduplicări legitime): „σιγά σιγά”, „πρωί πρωί”, „πολύ πολύ”
  repeatOk: L('πολύ σιγά λίγο πρωί γρήγορα ίσα κάτω πάνω άκρη πέρα όχι ναι καλά ένα ένας μία μια δύο δυο τρεις γύρω κάπου πότε χρόνια βήμα πλάι πρώτα πρώτος αργά μπράβο έλα'),
};

const B = String.raw`(?<![\p{L}\p{M}\p{N}_'’᾽ʼ])`;
const E = String.raw`(?![\p{L}\p{M}\p{N}_])`;
const POLYTONIC = /[ἀ-῿]/u;
const GREEK = /\p{Script=Greek}/u;
/** Ultima literă dinaintea poziției (sărind cifre, spații, semne) este grecească? */
function greekBefore(text, pos) {
  const m = /\p{L}(?=[^\p{L}]*$)/u.exec(text.slice(Math.max(0, pos - 40), pos));
  return !!m && GREEK.test(m[0]);
}
const finalSigma = (s) => s.replace(/σ$/u, 'ς');

// ---- μονοσύλλαβα που δεν τονίζονται ----
// (δεν περιλαμβάνονται: ή, πού, πώς, ούτε οι αδύνατοι τύποι μου/σου/του/της/τον/την/το/τα/μας/σας/τους/τις, που τονίζονται για αποφυγή παρανόησης)
const MONO = {};
for (const pair of ('καί και|νά να|θά θα|δέν δεν|δέ δε|μήν μην|μή μη|γιά για|μιά μια|μιάς μιας|δυό δυο|πιό πιο|πιά πια|ποιός ποιος|ποιά ποια|ποιό ποιο|ποιοί ποιοι|ποιές ποιες|ποιούς ποιους|ποιών ποιων|ναί ναι|μέ με|σέ σε|' +
  'στό στο|στόν στον|στήν στην|στή στη|στά στα|στούς στους|στίς στις|πρός προς|φώς φως|γής γης|ζώ ζω|ζεί ζει|πώ πω|βρώ βρω|δώ δω|θές θες|λές λες|πές πες|δές δες|βρές βρες|μπές μπες|βγές βγες|πάς πας|φάς φας|τρώς τρως|' +
  'τί τι|γιός γιος|γιό γιο|άν αν|σάν σαν|μά μα|γειά γεια|κάν καν|τρείς τρεις|χθές χθες|χτές χτες|πρίν πριν|μπά μπα|πλήν πλην|μέν μεν|σύν συν').split('|')) {
  const [bad, good] = pair.split(' ');
  MONO[bad] = good;
}
const MONO_RE = new RegExp(`${B}(${Object.keys(MONO).map((w) => w.replace(/ς$/u, '[σς]')).join('|')})${E}`, 'giu');

// ---- συχνές λέξεις γραμμένες χωρίς τόνο (μοναδικός δυνατός τονισμός) ----
const ACCENT = {};
for (const pair of ('ειναι είναι|οταν όταν|γιατι γιατί|επειδη επειδή|ομως όμως|επισης επίσης|δηλαδη δηλαδή|ισως ίσως|μεχρι μέχρι|οπως όπως|τωρα τώρα|εδω εδώ|εκει εκεί|παντα πάντα|ακομα ακόμα|ακομη ακόμη|' +
  'εχω έχω|εχει έχει|εχουν έχουν|εχουμε έχουμε|ηταν ήταν|ειμαι είμαι|εγω εγώ|εσυ εσύ|αυτο αυτό|αυτος αυτός|αυτη αυτή|καλημερα καλημέρα|καλησπερα καλησπέρα|ευχαριστω ευχαριστώ|παρακαλω παρακαλώ|' +
  'τιποτα τίποτα|καποιος κάποιος|κατι κάτι|οχι όχι|μαζι μαζί|πολυ πολύ|μετα μετά|χωρις χωρίς|αλλιως αλλιώς|σημερα σήμερα|αυριο αύριο|απο από').split('|')) {
  const [bad, good] = pair.split(' ');
  ACCENT[bad] = good;
}
const ACCENT_RE = new RegExp(`${B}(${Object.keys(ACCENT).map((w) => w.replace(/ς$/u, '[σς]')).join('|')})${E}`, 'giu');

// ---- τελικό ν ----
const NI_NEXT = String.raw`(?=(?:[αάεέηήιίοόυύωώκπτξψ]|μπ|ντ|γκ)\p{L})`;
const DATIVE_PREV = L('επί εν συν άμα');
const DATIVE_NEXT = L('αληθεία βοηθεία αιτήσει εισηγήσει επαύριον εξαιρέσει υποδείξει εμφανίσει προτάσει εγκρίσει');
const ARTICLES = L('ο η το οι τα του της των τον την τους τις μεν');
// μετά το «δε» μόνο σε βέβαια ρηματικά περιβάλλοντα (το «δε» μπορεί να είναι και ο αρχαίος σύνδεσμος: «ο δε Κώστας…»)
const DE_NEXT = L('είναι είμαι είσαι είμαστε είχα είχε είχαν έχω έχει έχεις έχουν έχουμε ήταν ήθελα ήθελε ήξερα ήξερε ήρθε ήρθα είδα είδε είπα είπε έρχεται υπάρχει υπάρχουν ακούω άκουσα ' +
  'ξέρω ξέρει ξέρεις ξέρουμε πάω πας πάει πάμε πειράζει πρέπει πιστεύω κάνει κάνω κάνεις καταλαβαίνω καταλαβαίνει καταλαβαίνεις μπορώ μπορεί μπορείς μπορούμε μπορούν το τον την τα τους τις του της');

// ---- μήνες και ημέρες (με κεφαλαίο) ----
const MONTH_FORMS = [];
for (const [a, b] of [['ιανουάρι', 'ιανουαρί'], ['φεβρουάρι', 'φεβρουαρί'], ['μάρτι', 'μαρτί'], ['απρίλι', 'απριλί'], ['μάι', 'μαΐ'], ['ιούνι', 'ιουνί'], ['ιούλι', 'ιουλί'], ['σεπτέμβρι', 'σεπτεμβρί'], ['οκτώβρι', 'οκτωβρί'], ['νοέμβρι', 'νοεμβρί'], ['δεκέμβρι', 'δεκεμβρί']]) {
  MONTH_FORMS.push(`${a}ος`, `${a}ο`, `${b}ου`);
}
MONTH_FORMS.push('αύγουστος', 'αύγουστο', 'αυγούστου');
for (const w of 'γενάρη φλεβάρη μάρτη απρίλη μάη ιούνη ιούλη σεπτέμβρη οκτώβρη νοέμβρη δεκέμβρη'.split(' ')) MONTH_FORMS.push(`${w}ς`, w);
MONTH_FORMS.push('κυριακή', 'κυριακής', 'κυριακές', 'σάββατο', 'σαββάτου', 'σάββατα');
const MONTH_RE = new RegExp(`${B}(${MONTH_FORMS.sort((x, y) => y.length - x.length).join('|')})${E}`, 'gu');

const LATIN_TO_GREEK = { A: 'Α', B: 'Β', E: 'Ε', Z: 'Ζ', H: 'Η', I: 'Ι', K: 'Κ', M: 'Μ', N: 'Ν', O: 'Ο', P: 'Ρ', T: 'Τ', Y: 'Υ', X: 'Χ', o: 'ο', a: 'α', v: 'ν', u: 'υ', p: 'ρ', i: 'ι', k: 'κ', x: 'χ', e: 'ε', t: 'τ' };

const fraseMsg = (right) => M(`Forma corectă a expresiei: „${right}”`, `Correct form of the phrase: “${right}”`, { el: `Η σωστή μορφή της φράσης: «${right}»` });
const PLEO = M('Pleonasm', 'Redundant expression (pleonasm)', { el: 'Πλεονασμός' });

/** Tabel: [regex, (m) => înlocuire, mesaj, safe?] */
function elTable(id, cat, table) {
  return rule(id, cat, (ctx) => {
    for (const [pattern, repl, msg, safe] of table) {
      scan(ctx, pattern, (m) => {
        if (ctx.protectedAt(m.index)) return null;
        const r = repl(m);
        if (r == null) return null;
        return { offset: m.index, length: m[0].length, rep: [matchCase(m[0], r)], msg, autofix: !!safe };
      });
    }
  });
}
const re = (src) => new RegExp(src, 'giu');

export const elRules = [
  rule('EL_EROTIMATIKO', 'punctuation', (ctx) => {
    // ελληνικό ερωτηματικό = «;» (το λατινικό «?» δεν χρησιμοποιείται)
    scan(ctx, /(?<=[\p{L}\p{N}»”"')\]])\?/gu, (m) => {
      if (ctx.protectedAt(m.index) || !greekBefore(ctx.text, m.index)) return null;
      return {
        offset: m.index,
        length: 1,
        rep: [';'],
        msg: M('În greacă semnul întrebării este „;”', 'The Greek question mark is “;”', { el: 'Το ελληνικό ερωτηματικό είναι το «;»' }),
      };
    });
  }),

  rule('EL_TELIKO_SIGMA', 'spelling', (ctx) => {
    const msg = M('La sfârșit de cuvânt se scrie „ς”, în interior „σ”', 'Use “ς” at the end of a word and “σ” elsewhere', { el: 'Στο τέλος της λέξης γράφεται «ς», αλλού «σ»' });
    scan(ctx, /(?<=\p{Script=Greek})σ(?![\p{L}\p{M}\p{N}'’᾽ʼ*_\-])/gu, (m) => {
      if (ctx.protectedAt(m.index)) return null;
      // συντομογραφίες με τελεία: «σσ.», «δισ.»
      if (ctx.text[m.index + 1] === '.') {
        const w = /\p{L}+$/u.exec(ctx.text.slice(Math.max(0, m.index - 8), m.index + 1));
        if (w && w[0].length <= 4) return null;
      }
      return { offset: m.index, length: 1, rep: ['ς'], msg, autofix: true };
    });
    scan(ctx, /ς(?=\p{Script=Greek})/gu, (m) => (ctx.protectedAt(m.index) ? null : { offset: m.index, length: 1, rep: ['σ'], msg, autofix: true }));
  }),

  rule('EL_TONOS_MONOSYLLAVA', 'spelling', (ctx) => {
    if (POLYTONIC.test(ctx.text)) return;
    scan(ctx, MONO_RE, (m) => {
      if (ctx.protectedAt(m.index)) return null;
      // «θά 'ρθω», «μού 'πε»: ο τόνος μπορεί να δικαιολογείται πριν από έκθλιψη
      if (/^[  ]?['’᾽ʼ]/u.test(ctx.text.slice(m.index + m[0].length, m.index + m[0].length + 2))) return null;
      const good = MONO[finalSigma(m[0].toLowerCase())];
      if (!good) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [matchCase(m[0], good)],
        msg: M('Cuvintele monosilabice nu primesc accent (sistemul monotonic)', 'Monosyllabic words take no accent mark (monotonic system)', { el: 'Οι μονοσύλλαβες λέξεις δεν παίρνουν τόνο (μονοτονικό σύστημα)' }),
      };
    });
  }),

  rule('EL_TONOS_LEIPEI', 'spelling', (ctx) => {
    scan(ctx, ACCENT_RE, (m) => {
      const w = m[0];
      if (ctx.protectedAt(m.index) || (w.length > 1 && w === w.toUpperCase())) return null; // ΚΕΦΑΛΑΙΑ: χωρίς τόνους
      const good = ACCENT[finalSigma(w.toLowerCase())];
      if (!good) return null;
      return {
        offset: m.index,
        length: w.length,
        rep: [matchCase(w, good)],
        msg: M(`Lipsește accentul: „${good}”`, `Missing accent mark: “${good}”`, { el: `Λείπει ο τόνος: «${good}»` }),
        autofix: true,
      };
    });
  }),

  rule('EL_TELIKO_NI', 'grammar', (ctx) => {
    const msg = M('„ν” final se păstrează înaintea vocalelor și a consoanelor κ, π, τ, ξ, ψ, μπ, ντ, γκ', 'Final “ν” is kept before vowels and before κ, π, τ, ξ, ψ, μπ, ντ, γκ', { el: 'Το τελικό ν διατηρείται πριν από φωνήεν και πριν από κ, π, τ, ξ, ψ, μπ, ντ, γκ' });
    scan(ctx, re(`${B}(τη|στη|δε) ${NI_NEXT}`), (m) => {
      if (ctx.protectedAt(m.index)) return null;
      const w = m[1];
      const prev = wordBefore(ctx, m.index);
      const next = wordAfter(ctx, m.index + m[0].length);
      const p = prev && prev.end >= m.index - 2 ? prev.text.toLowerCase() : '';
      const n = next ? next.text.toLowerCase() : '';
      const isDe = w.toLowerCase() === 'δε';
      if (isDe) {
        if (ARTICLES.has(p) || !DE_NEXT.has(n)) return null;
      } else if (DATIVE_PREV.has(p) || DATIVE_NEXT.has(n)) return null; // «επί τη ευκαιρία», «τη αληθεία»
      const upper = w.length > 1 && w === w.toUpperCase();
      return { offset: m.index, length: w.length, rep: [w + (upper ? 'Ν' : 'ν')], msg, autofix: !isDe };
    });
  }),

  rule('EL_MINES_MERES', 'grammar', (ctx) => {
    scan(ctx, MONTH_RE, (m) => {
      if (ctx.protectedAt(m.index)) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [m[0][0].toUpperCase() + m[0].slice(1)],
        msg: M('Numele lunilor și ale zilelor se scriu cu majusculă', 'Names of months and weekdays are capitalised', { el: 'Τα ονόματα των μηνών και των ημερών γράφονται με κεφαλαίο' }),
        autofix: true,
      };
    });
  }),

  elTable('EL_FRASEIS', 'spelling', [
    [re(`${B}(?:όσο|όσων) (?:αναφορά|αφορά)${E}`), () => 'όσον αφορά', fraseMsg('όσον αφορά')],
    [/(?<=^|[.;!·…] )Ως αναφορά(?= [τσ])/gu, () => 'Όσον αφορά', fraseMsg('όσον αφορά')],
    [re(`${B}εν μέρη${E}`), () => 'εν μέρει', fraseMsg('εν μέρει'), true],
    [re(`${B}εν τέλη${E}`), () => 'εν τέλει', fraseMsg('εν τέλει'), true],
    [re(`${B}εν ολίγης${E}`), () => 'εν ολίγοις', fraseMsg('εν ολίγοις'), true],
    [re(`${B}εν (?:πάσει περιπτώσει|πάση περίπτωση|πάσει περίπτωση)${E}`), () => 'εν πάση περιπτώσει', fraseMsg('εν πάση περιπτώσει'), true],
    [re(`${B}εν κατακλείδει${E}`), () => 'εν κατακλείδι', fraseMsg('εν κατακλείδι')],
    [re(`${B}παρεπιπτόντως${E}`), () => 'παρεμπιπτόντως', fraseMsg('παρεμπιπτόντως'), true],
    [re(`${B}σε ότι αφορά${E}`), () => 'σε ό,τι αφορά', fraseMsg('σε ό,τι αφορά')],
    [re(`${B}από ότι${E}`), () => 'από ό,τι', fraseMsg('από ό,τι')],
    [re(`${B}απ['’] ?ότι${E}`), () => 'απ\' ό,τι', fraseMsg('απ\' ό,τι')],
    [/(?<=^|[.;!·…] )Ότι (κι αν|και αν|και να)(?![\p{L}\p{M}])/gu, (m) => `Ό,τι ${m[1]}`, fraseMsg('ό,τι κι αν')],
    [re(`${B}ό, τι${E}`), () => 'ό,τι', fraseMsg('ό,τι'), true],
  ]),

  rule('EL_POLY', 'grammar', (ctx) => {
    const msg = M('Adverbul se scrie „πολύ” (cu υ și un singur λ)', 'The adverb is spelled “πολύ”', { el: 'Το επίρρημα γράφεται «πολύ» (με ύψιλον και ένα λάμδα)' });
    scan(ctx, re(`${B}(πολλή|πολλοί)(?= (?:καλά|καλός|καλό|ωραία|ωραίος|ωραίο|δύσκολο|εύκολο|γρήγορα|αργά|λίγο|πιο|περισσότερο|συχνά|νωρίς|σωστά|μακριά|κοντά)${E})`), (m) => ({ offset: m.index, length: m[0].length, rep: [matchCase(m[0], 'πολύ')], msg }));
    scan(ctx, re(`${B}(?:ευχαριστώ|ευχαριστούμε|συγγνώμη|λυπάμαι) (πολλή|πολλοί)${E}`), (m) => ({ offset: m.index + m[0].length - m[1].length, length: m[1].length, rep: ['πολύ'], msg }));
  }),

  elTable('EL_TAI_TE', 'grammar', [
    ...[['είσται', 'είστε'], ['είμασται', 'είμαστε'], ['μπορείται', 'μπορείτε'], ['θέλεται', 'θέλετε'], ['ξέρεται', 'ξέρετε']].map(([bad, good]) => [
      re(`${B}${bad}${E}`), () => good, M(`Persoana a II-a plural se termină în „-τε”: „${good}”`, `The second person plural ends in “-τε”: “${good}”`, { el: `Το β΄ πληθυντικό πρόσωπο λήγει σε «-τε»: «${good}»` }),
    ]),
    ...[['φαίνετε', 'φαίνεται'], ['έρχετε', 'έρχεται'], ['χρειάζετε', 'χρειάζεται'], ['πρόκειτε', 'πρόκειται'], ['σκέφτετε', 'σκέφτεται']].map(([bad, good]) => [
      re(`${B}${bad}${E}`), () => good, M(`Persoana a III-a singular a mediopasivului se termină în „-ται”: „${good}”`, `The third person singular of the mediopassive ends in “-ται”: “${good}”`, { el: `Το γ΄ ενικό της παθητικής φωνής λήγει σε «-ται»: «${good}»` }),
    ]),
  ]),

  rule('EL_EISAGOGIKA', 'typography', (ctx) => {
    // sugestie de stil: ghilimelele grecești sunt «…»
    if (!GREEK.test(ctx.text)) return;
    const idx = [];
    for (let i = 0; i < ctx.text.length; i++) if (ctx.text[i] === '"') idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    const msg = M('Ghilimelele grecești sunt «…»', 'Greek quotation marks are «…»', { el: 'Τα ελληνικά εισαγωγικά είναι «…»' });
    for (let k = 0; k < idx.length; k += 2) {
      ctx.add({ offset: idx[k], length: 1, rep: ['«'], msg, pr: 2.1 });
      ctx.add({ offset: idx[k + 1], length: 1, rep: ['»'], msg, pr: 2.1 });
    }
  }),

  elTable('EL_PLEONASMOS', 'style', [
    [re(`${B}(αν[εέ]β(?!οκατ)\\p{L}+) ε?πάνω${E}(?! (?:σ|απ|κάτω))`), (m) => m[1], PLEO],
    [re(`${B}(κατ[εέ]β\\p{L}+) κάτω${E}(?! (?:σ|απ))`), (m) => m[1], PLEO],
    [re(`${B}(επαν[αάεέ]λ\\p{L}+) (?:ξανά|πάλι)${E}`), (m) => m[1], PLEO],
    [re(`${B}(?:ξανά πάλι|πάλι ξανά)${E}`), () => 'ξανά', PLEO],
    [re(`${B}δωρεάν δώρ(ο|α)${E}`), (m) => `δώρ${m[1]}`, PLEO],
  ]),

  rule('EL_LATINIKA', 'spelling', (ctx) => {
    // λατινικοί χαρακτήρες-σωσίες μέσα σε ελληνική λέξη («Kαλημέρα» με λατινικό K)
    scan(ctx, /(?<![\p{L}\p{M}])[\p{L}\p{M}]*[A-Za-z][\p{L}\p{M}]*/gu, (m) => {
      const w = m[0];
      if (ctx.protectedAt(m.index)) return null;
      const greek = (w.match(/\p{Script=Greek}/gu) || []).length;
      const latin = w.match(/\p{Script=Latin}/gu) || [];
      if (greek < 2 || latin.length > greek || !latin.every((c) => Object.prototype.hasOwnProperty.call(LATIN_TO_GREEK, c))) return null;
      return {
        offset: m.index,
        length: w.length,
        rep: [w.replace(/\p{Script=Latin}/gu, (c) => LATIN_TO_GREEK[c])],
        msg: M('Litere latine amestecate într-un cuvânt grecesc', 'Latin letters mixed into a Greek word', { el: 'Λατινικοί χαρακτήρες μέσα σε ελληνική λέξη' }),
        autofix: true,
      };
    });
  }),
];
