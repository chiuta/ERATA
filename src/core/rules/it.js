// Regole per l'italiano, scritte in modo originale per ERATA (clean-room: formulate a partire dalla
// norma grammaticale e ortografica dell'italiano standard, senza consultare regole o liste di altri correttori).
import { M, rule, scan, tableRule, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));
export const itPack = {
  abbr: L('sig sig.ra sigg dott dott.ssa prof prof.ssa ing avv arch geom rag ecc pag pagg art es cfr vol cap fig tel p.es s.p.a s.r.l spett egr gent'),
  repeatOk: L('che di la piano là sì no su via ecco dai forte qua lì giù bene male presto adagio pian'),
};

const IT = (ro, en, it) => M(ro, en, { it });

const MESI = 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split(' ');
const GIORNI = 'lunedì martedì mercoledì giovedì venerdì sabato domenica'.split(' ');
const MINUSCOLE = new Set([...MESI, ...GIORNI]);
const FESTE = { aprile: '25', maggio: '1', giugno: '2', marzo: '8', novembre: '4', settembre: '20' };

// participi passati frequenti (lista chiusa: serve solo a riconoscere con certezza l'ausiliare «avere»)
const PP =
  'detto|fatto|visto|preso|messo|scritto|letto|chiesto|aperto|chiuso|avuto|dovuto|potuto|voluto|saputo|deciso|perso|vinto|capito|finito|mangiato|' +
  'parlato|trovato|comprato|lavorato|pensato|chiamato|portato|lasciato|cominciato|iniziato|cercato|ricevuto|venduto|sentito|dormito|risposto|creduto|' +
  'conosciuto|bevuto|pagato|giocato|studiato|imparato|guardato|ascoltato|telefonato|aspettato|incontrato|dimenticato|ricordato';

const ACC = { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù' };
const accentLast = (w, acute = false) => w.slice(0, -1) + (acute && /e$/i.test(w) ? 'é' : ACC[w.slice(-1).toLowerCase()]);

export const itRules = [
  tableRule('IT_GRAMMATICA', 'grammar', [
    [
      /\b(perch|poich|affinch|giacch|finch|sebben|bench|nonch|cosicch|anzich|fuorch|purch|allorch|dacch|sicch|talch|pressoch|granch)è\b/giu,
      (m) => m[0].slice(0, -1) + 'é',
      IT('Conjuncțiile în -ché au accent ascuțit', 'Conjunctions in -ché take an acute accent', 'Le congiunzioni in -ché hanno l’accento acuto'),
      'IT_ACCENTO_CHE',
    ],
    [
      /\b(nè|sè|\p{L}{3,}trè|potè|ripetè)\b/giu,
      (m) => m[0].slice(0, -1) + 'é',
      IT('Aici e-ul final este închis: accent ascuțit (é)', 'This final e is closed: acute accent (é)', 'Qui la e finale è chiusa: accento acuto (é)'),
      'IT_ACCENTO_CHE',
    ],
    [/\b(un) (amica|altra|isola|ora|idea|opera|attrice|università|erba|amicizia|azienda|esperienza|occasione|ipotesi|unità|epoca|emozione|aula|eccezione|offerta|immagine|impresa|estate|anima|arma|aria|onda|oasi|ombra)\b/giu, (m) => `un’${m[2]}`, IT('Înaintea vocalei, femininul cere apostrof: «un’»', 'Feminine nouns elide: “un’”', 'Davanti a vocale, il femminile vuole l’apostrofo: «un’»'), 'IT_ELISIONE'],
    [/\b(qualcun|nessun|ciascun|alcun) (altra)\b/giu, (m) => `${m[1]}’${m[2]}`, IT('Înaintea vocalei, femininul cere apostrof', 'The feminine form elides and takes an apostrophe', 'Davanti a vocale, il femminile vuole l’apostrofo'), 'IT_ELISIONE'],
    [/\b(un’|un') (amico|altro|uomo|albero)\b/giu, (m) => `un ${m[2]}`, IT('Masculinul nu primește apostrof', 'Masculine nouns take no apostrophe', 'Il maschile non vuole l’apostrofo'), 'IT_ELISIONE_M'],
    [/\b(un|qualcun|nessun|ciascun|alcun|buon)['’] ?(amico|altro|uomo|albero|anno|esempio|uovo|errore|ospite|attimo|istante|ufficio|animale|occhio|orario|ordine|ospedale|insegnante|appetito|inizio|appuntamento|anello|angolo|elenco|invito|incontro|impegno|ottimo|unico|ultimo)\b/giu, (m) => `${m[1]} ${m[2]}`, IT('Masculinul nu primește apostrof (trunchiere, nu eliziune)', 'Masculine: no apostrophe (truncation, not elision)', 'Il maschile non vuole l’apostrofo (è un troncamento, non un’elisione)'), 'IT_ELISIONE_M'],
    [/\bqual['’] ?(è|era)\b/giu, (m) => `qual ${m[1]}`, IT('«qual è» se scrie fără apostrof', '“qual è” has no apostrophe', '«qual è» si scrive senza apostrofo'), 'IT_QUAL_E'],
    [/\b(pò|pó)(?!['’\p{L}])/giu, () => "po'", IT('Trunchierea lui «poco»: «po’»', 'Truncation of “poco”: “po’”', 'Troncamento di «poco»: «po’»'), 'IT_PO'],
    [/\b([Uu]n) po(?!['’`´\p{L}\-])/gu, (m) => `${m[1]} po'`, IT('Trunchierea lui «poco» cere apostrof: «un po’»', 'Truncated “poco” needs an apostrophe: “un po’”', 'Il troncamento di «poco» vuole l’apostrofo: «un po’»'), 'IT_PO'],
  ]),

  // monosillabi che non vogliono l'accento
  tableRule('IT_ACCENTO_SUPERFLUO', 'spelling', [
    [
      /\b(quì|quà|sù|stà|stò|fà|và|sà|sò|blù|trè|rè|mè|fù|nò|trà|mà)\b(?!['’])/giu,
      (m) => m[0].normalize('NFD').replace(/[̀́]/g, '').normalize('NFC'),
      IT('Acest monosilab se scrie fără accent', 'This monosyllable takes no accent', 'Questo monosillabo si scrive senza accento'),
    ],
  ]),

  // parole tronche scritte senza accento (solo forme che, senza accento, non sono parole italiane)
  tableRule('IT_ACCENTO_MANCANTE', 'spelling', [
    [
      /\b(piu|gia|giu|cioe|puo|percio|lunedi|martedi|mercoledi|giovedi|venerdi|citta|universita|qualita|quantita|verita|societa|attivita|possibilita|realta|difficolta|laggiu|lassu|quaggiu|caffe|cosicche)\b(?!['’`´])/giu,
      (m) => (/^[A-Z]{2,3}$/.test(m[0]) || (/^Gia$/.test(m[0]) && /^ \p{Lu}/u.test(m.input.slice(m.index + 3, m.index + 5))) ? m[0] : accentLast(m[0])), // sigle (GIA) și nume (Gia Carangi)
      IT('Cuvânt oxiton: accentul grafic este obligatoriu', 'Stressed final vowel: the written accent is mandatory', 'Parola tronca: l’accento grafico è obbligatorio'),
    ],
    [
      /\b(perche|poiche|affinche|finche|benche|purche|nonche|anziche)\b(?!['’`´])/giu,
      (m) => accentLast(m[0], true),
      IT('Conjuncțiile în -ché cer accent ascuțit', 'Conjunctions in -ché need an acute accent', 'Le congiunzioni in -ché vogliono l’accento acuto'),
    ],
  ]),

  // apostrofo o accento staccato al posto della vocale accentata: «perche'», «e'», «citta'»
  rule('IT_APOSTROFO_ACCENTO', 'spelling', (ctx) => {
    const msg = IT('Se folosește vocala accentuată, nu apostroful', 'Use the accented vowel, not an apostrophe', 'Si usa la vocale accentata, non l’apostrofo');
    scan(ctx, /(?<![\p{L}'’])(piu|gia|giu|cioe|puo|percio|cosi|pero|lunedi|martedi|mercoledi|giovedi|venerdi|citta|universita|qualita|liberta|verita|societa|attivita|possibilita|realta|caffe)['’´](?!\p{L})/giu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [accentLast(m[1])],
      msg,
    }));
    // futuri: solo in minuscolo («Sara'» può essere un nome seguito da virgoletta)
    scan(ctx, /(?<![\p{L}'’])(sara|verra|fara|potra|dovra|andra|avra)['’´](?!\p{L})/gu, (m) => ({ offset: m.index, length: m[0].length, rep: [accentLast(m[1])], msg }));
    scan(ctx, /(?<![\p{L}'’])(perche|poiche|affinche|finche|benche|purche|nonche)['’´](?=[ ,.;:!?]|$)/giu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [accentLast(m[1], true)],
      msg,
    }));
    scan(ctx, /(?<![\p{L}\p{N}'’+`])([eE])['’](?= \p{L}|[,.;:!?]|$)/gu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [m[1] === 'E' ? 'È' : 'è'],
      msg: IT('Verbul «è» se scrie cu accent grav, nu cu apostrof', 'The verb “è” takes a grave accent, not an apostrophe', 'Il verbo «è» vuole l’accento grave, non l’apostrofo'),
    }));
  }),

  // forma dell'articolo davanti a s impura, z, gn, ps, x e davanti a vocale
  rule('IT_ARTICOLO', 'grammar', (ctx) => {
    const LO = { il: 'lo', un: 'uno', i: 'gli', dei: 'degli', del: 'dello', al: 'allo', nel: 'nello', sul: 'sullo', dal: 'dallo', quel: 'quello', bel: 'bello', ai: 'agli', nei: 'negli', sui: 'sugli', quei: 'quegli', bei: 'begli' };
    const msgLo = IT('Înainte de s + consoană, z, gn, ps, x se folosește «lo/uno/gli»', 'Before s + consonant, z, gn, ps, x use “lo/uno/gli”', 'Davanti a s impura, z, gn, ps, x si usa «lo/uno/gli»');
    scan(ctx, /\b(il|un|i|dei|del|al|nel|sul|dal|quel|bel|ai|nei|sui|quei|bei) (?=(?:s[bcdfglmnpqrtv]|z|gn|ps|x)\p{Ll}{2})/giu, (m) => {
      const art = m[1];
      // «i» maiuscola isolata o sigle: solo forme scritte normalmente
      if (art.length > 1 && art === art.toUpperCase()) return null;
      if (art === 'I' && !/(?:^|[.!?»”"]\s*)$/u.test(ctx.text.slice(Math.max(0, m.index - 3), m.index))) return null;
      const r = LO[art.toLowerCase()];
      const rep = art[0] === art[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r;
      return { offset: m.index, length: art.length, rep: [rep], msg: msgLo };
    });
    const EL = { il: 'l’', del: 'dell’', al: 'all’', nel: 'nell’', sul: 'sull’', dal: 'dall’', quel: 'quell’', bel: 'bell’' };
    scan(ctx, /\b(il|del|al|nel|sul|dal|quel|bel) (?=(?:[aeoàèéòó]|i(?![aeou])|u(?![aeio]))\p{Ll}{2})/giu, (m) => {
      const art = m[1];
      if (art === art.toUpperCase()) return null;
      const r = EL[art.toLowerCase()];
      const rep = art[0] === art[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [rep],
        msg: IT('Înaintea vocalei articolul se elidează: «l’»', 'Before a vowel the article elides: “l’”', 'Davanti a vocale l’articolo si elide: «l’»'),
      };
    });
  }),

  // spazio dopo l'apostrofo dell'elisione: «l' amico»
  rule('IT_APOSTROFO_SPAZIO', 'punctuation', (ctx) => {
    scan(ctx, /(?<![\p{L}'’‘])(l|un|dell|all|nell|sull|dall|quell|bell|sant|quest|c|d|m|t|s|v|n|dov|com|cos|nient|tutt|mezz|anch|senz|nessun|qualcun|buon)(['’]) +(?=\p{L})/giu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [`${m[1]}${m[2]}`],
      msg: IT('După apostroful eliziunii nu se pune spațiu', 'No space after the apostrophe of an elision', 'Dopo l’apostrofo dell’elisione non va lo spazio'),
      autofix: true,
    }));
  }),

  rule('IT_MESI_GIORNI', 'grammar', (ctx) => {
    for (const w of ctx.words) {
      const lower = w.text.toLowerCase();
      if (!MINUSCOLE.has(lower) || w.text === lower || w.text === w.text.toUpperCase()) continue;
      const before = textBefore(ctx.text, w.start);
      if (!before || /[.!?:«“"—–\-(\[…]$/u.test(before)) continue;
      // nomi propri, festività e odonimi: «Primo Maggio», «via XX Settembre», «Domenica Rossi», «Venerdì Santo»
      if (/(?:^|[\s'’])\p{Lu}[\p{L}]*$/u.test(before)) continue;
      const day = /(\d+)[°º]?$/.exec(before);
      if (day && FESTE[lower] === day[1]) continue; // «il 25 Aprile», «il 1° Maggio» come nomi di festività
      if (/^ (?:delle Palme|di Pasqua|in Albis)\b/.test(ctx.text.slice(w.end, w.end + 14))) continue;
      if (/\b(?:via|viale|piazza|piazzale|corso|largo|ponte|stazione|signora|signor|sig\.ra|sig\.|dott\.|san|santa)(?:\s+\S+)?$/iu.test(before)) continue;
      if (/^[  ]\p{Lu}/u.test(ctx.text.slice(w.end, w.end + 2))) continue;
      ctx.add({
        offset: w.start,
        length: w.text.length,
        rep: [lower],
        msg: IT('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', 'I nomi dei mesi e dei giorni si scrivono con la minuscola'),
      });
    }
  }),

  // «a/anno/o/ai» al posto di «ha/hanno/ho/hai» e viceversa, solo in contesti sicuri
  tableRule('IT_H_AVERE', 'grammar', [
    [new RegExp(`\\b(lui|lei|egli|ella|essa|esso|mi|ti|ci|vi|gli|ne|non) a (${PP}|dato)\\b`, 'giu'), (m) => (/^letto$/i.test(m[2]) ? m[0] : `${m[1]} ha ${m[2]}`), IT('Auxiliarul «avere»: «ha» (cu h)', 'Auxiliary “avere”: “ha” (with h)', 'Ausiliare «avere»: «ha» (con l’acca)')],
    [new RegExp(`\\b(loro|essi|esse|mi|ti|ci|vi|gli|non|lo|li|ne) anno (${PP}|dato)\\b`, 'giu'), (m) => `${m[1]} hanno ${m[2]}`, IT('Auxiliarul «avere»: «hanno» (cu h)', 'Auxiliary “avere”: “hanno” (with h)', 'Ausiliare «avere»: «hanno» (con l’acca)')],
    [new RegExp(`\\b(io|non|mi|ti|ci|vi|gli|ne) o (${PP})\\b`, 'giu'), (m) => `${m[1]} ho ${m[2]}`, IT('Auxiliarul «avere»: «ho» (cu h)', 'Auxiliary “avere”: “ho” (with h)', 'Ausiliare «avere»: «ho» (con l’acca)')],
    [new RegExp(`\\b(tu|non|mi|ci|gli|lo|la|li|ne) ai (${PP})\\b`, 'giu'), (m) => `${m[1]} hai ${m[2]}`, IT('Auxiliarul «avere»: «hai» (cu h)', 'Auxiliary “avere”: “hai” (with h)', 'Ausiliare «avere»: «hai» (con l’acca)')],
    [/\b(un|ogni|buon|quest['’]|dell['’]|all['’]|nell['’]) ?hanno\b/giu, (m) => m[0].replace(/hanno$/i, 'anno'), IT('Substantivul «anno» se scrie fără h', 'The noun “anno” has no h', 'Il nome «anno» si scrive senza acca')],
    [/\b(l['’])hanno (scorso|prossimo|venturo|seguente|successivo|precedente)\b/giu, (m) => `${m[1]}anno ${m[2]}`, IT('Substantivul «anno» se scrie fără h', 'The noun “anno” has no h', 'Il nome «anno» si scrive senza acca')],
    [/\b(fino|in base|vado|andiamo) ha\b/giu, (m) => `${m[1]} a`, IT('Prepoziția «a» se scrie fără h', 'The preposition “a” has no h', 'La preposizione «a» si scrive senza acca')],
  ]),

  // «c'è ne», «c'è l'ho» per «ce ne», «ce l'ho»
  tableRule('IT_CE_NE', 'grammar', [
    [/\bc['’]è (ne|n['’]è|n['’]era)\b/giu, (m) => `ce ${m[1]}`, IT('Se scrie «ce ne», nu «c’è ne»', 'Write “ce ne”, not “c’è ne”', 'Si scrive «ce ne», non «c’è ne»')],
    [/\bc['’]è (l['’]h(?:o|ai|a|anno|abbiamo|avete))\b/giu, (m) => `ce ${m[1]}`, IT('Se scrie «ce l’ho», nu «c’è l’ho»', 'Write “ce l’ho”, not “c’è l’ho”', 'Si scrive «ce l’ho», non «c’è l’ho»')],
    [/\bc['’]è (la|le|li) (faccio|fai|fa|facciamo|fate|fanno|farò|farai|farà|faremo|farete|faranno)\b/giu, (m) => `ce ${m[1]} ${m[2]}`, IT('Se scrie «ce la faccio», nu «c’è la faccio»', 'Write “ce la faccio”, not “c’è la faccio”', 'Si scrive «ce la faccio», non «c’è la faccio»')],
  ]),

  tableRule('IT_ORTOGRAFIA', 'spelling', [
    [/\bpultroppo\b/giu, () => 'purtroppo', IT('Corect: «purtroppo»', 'Correct: “purtroppo”', 'Si scrive «purtroppo»')],
    [/\bpropio\b/giu, () => 'proprio', IT('Corect: «proprio»', 'Correct: “proprio”', 'Si scrive «proprio»')],
    [/\bdaccordo\b/giu, () => 'd’accordo', IT('Corect: «d’accordo»', 'Correct: “d’accordo”', 'Si scrive «d’accordo»')],
    [/\bsopratutto\b/giu, () => 'soprattutto', IT('Corect: «soprattutto» (cu tt dublu)', 'Correct: “soprattutto” (double tt)', 'Si scrive «soprattutto» (con due t)')],
    [/\bsopraluog(o|hi)\b/giu, (m) => `sopralluog${m[1]}`, IT('Corect: «sopralluogo»', 'Correct: “sopralluogo”', 'Si scrive «sopralluogo»')],
    [/\b(\p{L}{2,})zzion([ei])\b/giu, (m) => `${m[1]}zion${m[2]}`, IT('Sufixul -zione se scrie cu un singur z', 'The suffix -zione has a single z', 'Il suffisso -zione si scrive con una sola z')],
    [/\baccellera(\p{L}*)\b/giu, (m) => `accelera${m[1]}`, IT('Corect: «accelerare» (un singur l)', 'Correct: “accelerare” (one l)', 'Si scrive «accelerare» (con una l)')],
    [/\bareo(port|plan|naut|nav|dinamic)(\p{L}*)\b/giu, (m) => `aero${m[1]}${m[2]}`, IT('Prefixul este «aero-»', 'The prefix is “aero-”', 'Il prefisso è «aero-»')],
    [/\bmetereolog(\p{L}*)\b/giu, (m) => `meteorolog${m[1]}`, IT('Corect: «meteorologia»', 'Correct: “meteorologia”', 'Si scrive «meteorologia»')],
    [/\b(in)?coscenz(a|e)\b/giu, (m) => `${m[1] || ''}coscienz${m[2]}`, IT('Corect: «coscienza» (cu i)', 'Correct: “coscienza” (with i)', 'Si scrive «coscienza» (con la i)')],
    [/\bconoscienz(a|e)\b/giu, (m) => `conoscenz${m[1]}`, IT('Corect: «conoscenza» (fără i)', 'Correct: “conoscenza” (no i)', 'Si scrive «conoscenza» (senza i)')],
    [/\bscenz(a|e|iat[oi])\b/giu, (m) => `scienz${m[1]}`, IT('Corect: «scienza» (cu i)', 'Correct: “scienza” (with i)', 'Si scrive «scienza» (con la i)')],
    [/\b(suffic|effic|defic)ent(e|i|emente)\b/giu, (m) => `${m[1]}ient${m[2]}`, IT('Se scrie cu i: «-ciente»', 'Spelt with i: “-ciente”', 'Si scrive con la i: «-ciente»')],
    [/\bingegnier(e|i|a)\b/giu, (m) => `ingegner${m[1]}`, IT('Corect: «ingegnere» (fără i)', 'Correct: “ingegnere” (no i)', 'Si scrive «ingegnere» (senza i)')],
    [/\bperfavore\b/giu, () => 'per favore', IT('Se scrie separat: «per favore»', 'Two words: “per favore”', 'Si scrive staccato: «per favore»')],
    [/\bapparte\b/giu, () => 'a parte', IT('Se scrie separat: «a parte»', 'Two words: “a parte”', 'Si scrive staccato: «a parte»')],
    [/\bdaltronde\b/giu, () => 'd’altronde', IT('Corect: «d’altronde»', 'Correct: “d’altronde”', 'Si scrive «d’altronde»')],
    [/\bsenzaltro\b/giu, () => 'senz’altro', IT('Corect: «senz’altro»', 'Correct: “senz’altro”', 'Si scrive «senz’altro»')],
    [/\btuttaltro\b/giu, () => 'tutt’altro', IT('Corect: «tutt’altro»', 'Correct: “tutt’altro”', 'Si scrive «tutt’altro»')],
    [/\bd['’]avvero\b/giu, () => 'davvero', IT('Corect: «davvero», într-un cuvânt', 'Correct: “davvero”, one word', 'Si scrive «davvero», in una parola')],
    [/\bcosidett([oaie])\b/giu, (m) => `cosiddett${m[1]}`, IT('Corect: «cosiddetto»', 'Correct: “cosiddetto”', 'Si scrive «cosiddetto» (con due d)')],
    [/\boviament(e)\b/giu, () => 'ovviamente', IT('Corect: «ovviamente»', 'Correct: “ovviamente”', 'Si scrive «ovviamente»')],
    [/\besterefatt([oaie])\b/giu, (m) => `esterrefatt${m[1]}`, IT('Corect: «esterrefatto»', 'Correct: “esterrefatto”', 'Si scrive «esterrefatto»')],
    [/\bbiricchin([oaie])\b/giu, (m) => `birichin${m[1]}`, IT('Corect: «birichino»', 'Correct: “birichino”', 'Si scrive «birichino»')],
    [/\bqualcosaltro\b/giu, () => 'qualcos’altro', IT('Corect: «qualcos’altro»', 'Correct: “qualcos’altro”', 'Si scrive «qualcos’altro»')],
  ]),

  tableRule('IT_PLEONASMO', 'style', [
    [/\bpiù (migliore|migliori|peggiore|peggiori|maggiore|maggiori|minore|minori|superiore|superiori|inferiore|inferiori|meglio|peggio)\b/giu, (m) => m[1], IT('Comparativul nu se întărește cu «più»', 'A comparative is not reinforced with “più”', 'Il comparativo non si rafforza con «più»')],
    [/\ba me mi\b/giu, () => 'a me', IT('Pleonasm: «a me mi»', 'Pleonasm: “a me mi”', 'Pleonasmo: «a me mi»')],
    [/\ba te ti\b/giu, () => 'a te', IT('Pleonasm: «a te ti»', 'Pleonasm: “a te ti”', 'Pleonasmo: «a te ti»')],
    [/\bma però\b/giu, () => 'ma', IT('Pleonasm: «ma però»', 'Pleonasm: “ma però”', 'Pleonasmo: «ma però»')],
  ]),
];
