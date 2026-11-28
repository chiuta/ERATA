// English rules, authored from scratch for ERATA.
import { M, rule, scan, matchCase, tableRule } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

const EN_PREFIXES = L('de re co non pre post anti semi multi ex self pro sub over under mid mini micro macro mega ultra inter intra counter cross half quasi pseudo un ante bi tri neo out up down all ill well vice near part full super extra hyper meta mono poly trans pan proto para psycho eco geo bio electro anglo franco sino indo euro afro');

export const enPack = {
  abbr: L(`mr mrs ms dr prof sr jr st vs etc no fig inc ltd co jan feb mar apr jun jul aug sep sept oct nov dec approx dept est misc vol pp ca cf al ave blvd rd gov sen rep lt col gen sgt capt cpl cmdr adm maj rev hon mt corp assn bros messrs mon tue tues wed thu thur thurs fri ph ibid op cit eds esp incl excl lb lbs oz ft sq hwy ste univ assoc asst atty mich minn neb nev tenn wyo`),
  repeatOk: L('had that do can very so no yes bye knock really is will might oh ha well far long many much more less little bit near'),
  /** „de-icing”, „re-enter”: prefix + cuvânt valid. */
  hyphenOk(parts, spell) {
    return parts.length === 2 && EN_PREFIXES.has(parts[0].toLowerCase()) && parts[1].length >= 3 && spell(parts[1]);
  },
  /** Împrumuturi cu diacritice (café, naïve, résumé): acceptate dacă forma fără diacritice e corectă. */
  altSpell(w, spell) {
    const base = w.normalize('NFD').replace(/\p{M}/gu, '');
    return base !== w.normalize('NFD') && base.length >= 3 && spell(base);
  },
};

// „an” înaintea unui sunet vocalic; excepții scrise de mână
const AN_ACRONYM_LETTERS = new Set('aefhilmnorsx'.split(''));
const A_BEFORE_VOWEL_LETTER = /^(uni(?!n|m)|use|usu|uti|ura|uro|eu|one|once|ubiq|ukr|ufo|uk\b|euro|ewe|ut(?:e|a)h)/i;
const AN_BEFORE_CONSONANT_LETTER = /^(hour|honest|honou?r|heir|hono)/i;

// sigla se citește ca un cuvânt (NASA, RAM, LAN, NATO) sau literă cu literă (FBI, SQL, MBA)? Doar a doua categorie are regulă sigură.
const WORDLIKE_ACRONYM = /[^AEIOU][AEIOU][^AEIOU]/;

function needsAn(word) {
  if (!word) return null;
  // literă izolată sau literă + cratimă/punct: „a U-turn”, „an X-ray”, „a U.S. citizen”
  const one = /^([A-Za-z])(?:[-.]|$)/.exec(word);
  if (one && /^[A-Z]$/.test(one[1])) return AN_ACRONYM_LETTERS.has(one[1].toLowerCase());
  // sigle: „an FBI”, „an MP3”; cele citite ca un cuvânt (NASA, RAM, LAN) nu au regulă sigură
  const caps = /^[A-Z]{2,}/.exec(word);
  if (caps && (caps[0].length === word.length || /^[A-Z]{2,}[\d-]/.test(word))) {
    if (WORDLIKE_ACRONYM.test(caps[0]) || caps[0].length > 5) return null;
    return AN_ACRONYM_LETTERS.has(word[0].toLowerCase());
  }
  if (AN_BEFORE_CONSONANT_LETTER.test(word)) return true;
  if (A_BEFORE_VOWEL_LETTER.test(word)) return false;
  return /^[aeiou]/i.test(word);
}

const IRREG_PAST = 'went saw took made came got gave ate wrote knew thought brought said found told felt became began ran spoke sat stood wore chose drove flew grew threw';

export const enRules = [
  rule('EN_I', 'grammar', (ctx) => {
    scan(ctx, /(?<![\p{L}\p{N}'’])i(?=(?:'(?:m|ll|ve|d)|’(?:m|ll|ve|d))?(?![\p{L}\p{N}]))/gu, (m) => {
      const next = ctx.text[m.index + 1];
      const prev = ctx.text[m.index - 1];
      // „i.e.”, „(i)”, „i)” (numerotare romană/enumerare) nu sunt pronumele „I”
      if ((next === '.' && /\p{L}/u.test(ctx.text[m.index + 2] || '')) || next === ')' || prev === '(' || prev === '.' || next === '-' ) return null;
      // variabilă / indice / literă („for i in range”, „where i is the index”, „the letter i”, „i = 0”, „a[i]”)
      if (prev === '[' || prev === '_' || prev === '`' || /^\s*(?:[=<>+*\/^\]:%]|--|\+\+)/.test(ctx.text.slice(m.index + 1, m.index + 5))) return null;
      const nw = /^\s+(\p{L}+)/u.exec(ctx.text.slice(m.index + 1, m.index + 20));
      if (nw && /^(?:is|are|ranges|runs|equals|th|in|from|iterates|indexes|denotes|represents)$/i.test(nw[1])) return null;
      const pw = /(\p{L}+)\s+$/u.exec(ctx.text.slice(Math.max(0, m.index - 24), m.index));
      if (pw && /^(?:letter|index|variable|dotless|subscript|vowel|counter|loop|sum)$/i.test(pw[1])) return null;
      if (pw && nw && /^(?:let|for|each|where)$/i.test(pw[1]) && /^(?:be|in|is|from|to|th|ranges|runs)$/i.test(nw[1])) return null;
      return {
        offset: m.index,
        length: 1,
        rep: ['I'],
        msg: M('Pronumele „I” se scrie cu majusculă', 'The pronoun “I” is always capitalised'),
        autofix: true,
      };
    });
  }),

  rule('EN_A_AN', 'grammar', (ctx) => {
    scan(ctx, /(?<![\p{L}'’-])(a|an|A|An)\s+([\p{L}][\p{L}'’-]*)/gu, (m) => {
      const art = m[1];
      const word = m[2];
      // „Vitamin A and C”, „Plan A is”, „Type A”, „Grade A eggs”: „A” majuscul în interiorul propoziției este etichetă, nu articol
      if (art === 'A') {
        const before = ctx.text.slice(Math.max(0, m.index - 3), m.index).trimEnd();
        if (before && !/[.!?…:;"“”«»(\[—–-]$/u.test(before)) return null;
      }
      if (/^(?:and|or|to|through|thru|vs|versus|nor|but)$/i.test(word)) return null; // „items a and b”
      if (ctx.text[m.index - 1] === '(') return null; // „(a) and”
      const an = needsAn(word);
      if (an === null) return null;
      const isAn = art.toLowerCase() === 'an';
      if (isAn === an) return null;
      if (isAn && /^hist/i.test(word)) return null; // „an historic” acceptat în engleza britanică
      return {
        offset: m.index,
        length: art.length,
        rep: [matchCase(art, an ? 'an' : 'a')],
        msg: M(`Articolul potrivit aici este „${an ? 'an' : 'a'}”`, `Use “${an ? 'an' : 'a'}” before “${word}”`),
        autofix: true,
      };
    });
  }),

  tableRule('EN_AGREEMENT', 'grammar', [
    [/(?<!\b(?:does|did|do|would|could|should|can|will|shall|may|might|must|let|lets|make|makes|made|help|helps|had|to|not|n['’]t|if|when|that|and|or|but|nor|than|as|why|how|what|where|who|whether|then|never|ever|also|just|only|still|would['’]ve|could['’]ve|should['’]ve)\s)\b(he|she|it) (have|don't|don’t|are)\b/giu, (m) => (m[0].startsWith('IT ') ? m[0] : `${m[0].split(' ')[0]} ${{ have: 'has', "don't": "doesn't", 'don’t': 'doesn’t', are: 'is' }[m[0].split(' ')[1].toLowerCase()]}`), M('Acordul subiect–predicat', 'Subject–verb agreement')],
    [/\b(they|we|you) (is|has|doesn't|doesn’t)\b/giu, (m) => `${m[0].split(' ')[0]} ${{ is: 'are', has: 'have', "doesn't": "don't", 'doesn’t': 'don’t' }[m[0].split(' ')[1].toLowerCase()]}`, M('Acordul subiect–predicat', 'Subject–verb agreement')],
    [/(?<!\p{Lu}[\p{L}.]*\s)\bI (is|are|has|does)\b/gu, (m) => `I ${{ is: 'am', are: 'am', has: 'have', does: 'do' }[m[1]]}`, M('Acordul subiect–predicat', 'Subject–verb agreement')],
  ]),

  tableRule('EN_COULD_OF', 'grammar', [
    [/\b(could|should|would|must|might) of\b/giu, (m) => `${m[1]} have`, M('Se scrie „have”, nu „of”', 'It is “have”, not “of”')],
    [/\balot\b/giu, (m) => matchCase(m[0], 'a lot'), M('Corect: „a lot”', 'Correct: “a lot”')],
    [/\b(more|less|better|worse|bigger|smaller|rather|other|greater|fewer|higher|lower|faster|slower|older|younger|easier|harder|larger|taller|shorter|longer|stronger|weaker|richer|poorer|cheaper|smarter|happier|lighter|heavier|louder|quieter|newer|earlier|wiser|nicer|closer|warmer|colder|cooler|hotter|deeper|wider|narrower|thinner|thicker|safer|tougher|cleaner|busier|funnier|healthier|wealthier) then\b/giu, (m) => `${m[1]} than`, M('Comparativ: „than”', 'Comparatives take “than”')],
    [/\b(and|but|if|until|just|since) than\b/giu, (m) => `${m[1]} then`, M('Secvență temporală: „then”', 'Sequence in time: “then”')],
    [/\byour welcome\b/giu, (m) => matchCase(m[0], "you're welcome"), M('Corect: „you’re welcome”', 'Correct: “you’re welcome”')],
    [/\byour (not|the best|the one|the only)\b(?![-'’])/giu, (m) => `you're ${m[1]}`, M('„you’re” = „you are”', '“you’re” means “you are”')],
    [/\byour (a|an)\b(?![-'’.])(?= \p{Ll})/gu, (m) => `you're ${m[1]}`, M('„you’re” = „you are”', '“you’re” means “you are”')],
    [/\b(you're|you’re) (own|car|house|phone|email|account|life|dog|cat|website|book)\b(?![-'’])/giu, (m) => `your ${m[2]}`, M('Posesivul este „your”', 'The possessive is “your”')],
    [/\bits (a|an|the|not|been|okay|ok)\b(?![-'’])/giu, (m) => `it's ${m[1]}`, M('„it’s” = „it is/has”', '“it’s” means “it is/has”')],
    [/\b(it's|it’s) (own|purpose|shape|colou?r|owner|features|members)\b(?![-'’])/giu, (m) => `its ${m[2]}`, M('Posesivul este „its”', 'The possessive is “its”')],
    [/\b(their|there) (is|are|was|were|isn't|aren't)\b/giu, (m) => (m[1].toLowerCase() === 'their' ? `there ${m[2]}` : m[0]), M('„there is/are” (nu „their”)', '“there is/are”, not “their”')],
    [/\bthey're (own|car|house|dog|cat|website)\b(?![-'’])/giu, (m) => `their ${m[1]}`, M('Posesivul este „their”', 'The possessive is “their”')],
    [/\b(a|an) (children|men|women|peoples)\b(?!['’]s?\b)/giu, (m) => `${{ people: 'a person', peoples: 'a person', children: 'a child', men: 'a man', women: 'a woman' }[m[2].toLowerCase()]}`, M('Substantiv la plural după „a/an”', 'Plural noun after “a/an”')],
    [/\b(this) (things|days|years|ways|problems|ideas)\b(?!['’]s?\b)/giu, (m) => `these ${m[2]}`, M('Acord singular/plural', 'Number agreement')],
    [/\b(these|those) (thing|person|day|year|time|way|problem|idea)\b(?![-'’\p{L}])/giu, (m) => `${m[1]} ${m[2]}s`, M('Acord singular/plural', 'Number agreement')],
  ]),

  rule('EN_PAST_AFTER_AUX', 'grammar', (ctx) => {
    const past = IRREG_PAST.split(' ').join('|');
    const base = { went: 'go', saw: 'see', took: 'take', made: 'make', came: 'come', got: 'get', gave: 'give', ate: 'eat', wrote: 'write', knew: 'know', thought: 'think', brought: 'bring', said: 'say', found: 'find', told: 'tell', felt: 'feel', became: 'become', began: 'begin', ran: 'run', spoke: 'speak', sat: 'sit', stood: 'stand', wore: 'wear', chose: 'choose', drove: 'drive', flew: 'fly', grew: 'grow', threw: 'throw' };
    scan(ctx, new RegExp(`\\b(did|didn't|didn’t|does|doesn't|doesn’t|do|don't|don’t|can|could|should|would|will|won't|won’t|to) (${past})\\b`, 'giu'), (m) => {
      const aux = m[1].toLowerCase();
      const v = m[2].toLowerCase();
      if (aux === 'to' && /^(got|said|thought|found|felt)$/.test(v)) return null;
      // „saw”, „found”, „felt”, „spoke” sunt și verbe/substantive la forma de bază: „can saw through”, „will found a company”
      if (/^(saw|found|felt|spoke|ran|wore)$/.test(v) && !/^(did|didn't|didn’t|does|doesn't|doesn’t|do|don't|don’t)$/.test(aux)) return null;
      // „can”, „will”, „do” substantive („a can made of tin”, „the will took effect”): după determinant sau adjectiv
      if (/^(can|will|do|to)$/.test(aux)) {
        const pw = /(\p{L}+)\s+$/u.exec(ctx.text.slice(Math.max(0, m.index - 24), m.index));
        if (pw && /^(a|an|the|this|that|his|her|its|my|our|your|their|one|each|every|any|some|no|last|free|empty|tin|soda|beer|aluminum|aluminium|living|good|ill|strong|final|only)$/i.test(pw[1])) return null;
        if (aux === 'to' && pw && /^(went|come|came|going|back|up|down|over|from|due|prior|according|next|close|compared|relative|thanks)$/i.test(pw[1])) return null; // „back to made”, „due to took”
      }
      return {
        offset: m.index + m[1].length + 1,
        length: m[2].length,
        rep: [base[m[2].toLowerCase()]],
        msg: M('După verbul auxiliar se folosește forma de bază', 'Use the base form after an auxiliary'),
      };
    });
  }),
];
