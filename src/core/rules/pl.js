// Reguły dla języka polskiego dla ERATA – sformułowane samodzielnie (clean-room) na podstawie znajomości normy
// (zasady pisowni i interpunkcji polskiej); bez reguł, list ani danych z innych korektorów.
// Pachet de reguli pentru poloneză: puține reguli, de înaltă precizie; mesajele sunt în ro/en/pl.
import { M, rule, scan, uni, matchCase } from './util.js';

// ---- utilitare locale (repetate în fiecare pachet: fișierele comune nu se modifică) ----
const L = (s) => new Set(s.split(/\s+/).filter(Boolean));
const NB = '(?<![\\p{L}\\p{N}_])'; // limită de cuvânt Unicode, la stânga
const NA = '(?![\\p{L}\\p{N}_])'; // … și la dreapta

/** Tabel de substituții ca `tableRule`, dar cu `autofix`/`pr` și fără potriviri în URL-uri/e-mailuri. */
function fixTable(id, cat, table, { autofix = false, pr } = {}) {
  return rule(id, cat, (ctx) => {
    for (const [pattern, repl, msg] of table) {
      const local = uni(pattern);
      scan(ctx, pattern, (m) => {
        if (ctx.protectedAt(m.index)) return null;
        return { offset: m.index, length: m[0].length, rep: [matchCase(m[0], typeof repl === 'function' ? repl(m) : m[0].replace(local, repl))], msg, autofix, pr };
      });
    }
  });
}

/** Virgulă lipsă înaintea unei conjuncții: `need(cuvântul precedent, cu litere mici)` decide dacă se semnalează. */
function commaRule(id, conj, need, msg) {
  const re = new RegExp(`${NB}(\\p{L}+)( +)(${conj})(?![\\p{L}\\p{N}_-])`, 'giu');
  return rule(id, 'punctuation', (ctx) => {
    scan(ctx, re, (m) => (need(m[1].toLowerCase()) && !ctx.protectedAt(m.index) ? { offset: m.index, length: m[0].length, rep: [`${m[1]}, ${m[3]}`], msg } : null));
  });
}
/** Pentru conjuncțiile care cer mereu virgulă: semnalăm după orice cuvânt, în afară de particulele/conjuncțiile din `except`. */
const unlessAfter = (except, shortOk) => (w) => !except.has(w) && (w.length >= 3 || shortOk.has(w));

/** Ghilimele drepte "…" → ghilimelele limbii; doar sugestie de stil, doar pentru perechi clare. */
function quotesRule(id, open, close, msg) {
  return rule(id, 'style', (ctx) => {
    const t = ctx.text;
    const idx = [];
    for (let i = 0; i < t.length; i++) if (t[i] === '"' && !ctx.protectedAt(i)) idx.push(i);
    if (idx.length < 2 || idx.length % 2) return;
    for (let k = 0; k < idx.length; k += 2) {
      const a = idx[k];
      const b = idx[k + 1];
      if (b - a < 2) return;
      if (a > 0 && !/[\s(\[—–]/u.test(t[a - 1])) return;
      if (/\s/.test(t[a + 1]) || /\s/.test(t[b - 1])) return;
      if (b + 1 < t.length && /[\p{L}\p{N}]/u.test(t[b + 1])) return;
    }
    for (let k = 0; k < idx.length; k += 2) {
      ctx.add({ offset: idx[k], length: 1, rep: [open], msg });
      ctx.add({ offset: idx[k + 1], length: 1, rep: [close], msg });
    }
  });
}

/** Interval de ani scris cu cratimă (1939-1945) → linie de pauză scurtă (1939–1945). */
function yearRangeRule(id, msg) {
  return rule(id, 'typography', (ctx) => {
    scan(ctx, /(?<![\p{L}\p{N}_\-–/.,:])(1\d{3}|20\d{2})-(1\d{3}|20\d{2})(?![\p{L}\p{N}_\-–/]|[.,:]\d)/gu, (m) => {
      if (+m[2] <= +m[1] || ctx.protectedAt(m.index)) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[1]}–${m[2]}`], msg };
    });
  });
}

/** Abrevieri care cer punct (scrise aici fără punct; se semnalează forma cu literă mică și cea cu inițială majusculă). */
function abbrDotRule(id, words, msg, extra, more) {
  const all = words.split(' ').flatMap((w) => [w, w[0].toUpperCase() + w.slice(1)]).join('|');
  const re = new RegExp(`(?<![\\p{L}\\p{N}_.\\-/@'’])(${all})(?=[ \\u00a0,;:)\\n]|$)`, 'gu');
  return rule(id, 'punctuation', (ctx) => {
    scan(ctx, re, (m) => {
      if (ctx.protectedAt(m.index) || (extra && !extra(m, ctx))) return null;
      return { offset: m.index, length: m[0].length, rep: [`${m[0]}.`], msg, autofix: true };
    });
    if (more) more(ctx);
  });
}

/** Nume de luni/zile scrise cu majusculă într-un context sigur: specs = [[regex cu grupurile (context)(nume), autofix]]. */
function lowerNameRule(id, specs, msg) {
  return rule(id, 'grammar', (ctx) => {
    for (const [re, autofix] of specs) {
      scan(ctx, re, (m) => ({ offset: m.index + m[1].length, length: m[2].length, rep: [m[2].toLowerCase()], msg, autofix }));
    }
  });
}

export const plPack = {
  abbr: L('np itd itp tzw tzn tj prof doc inż hab ul al pl tel godz min im św wyd red tys mln mld zob por str ryc tab pkt ust art poz woj pow gm os ww cd cdn br ub pn wt śr czw pt sob niedz'),
  repeatOk: L('to'),
};

const msgRozdz = M('Se scrie în cuvinte separate', 'Written as separate words', { pl: 'Piszemy rozdzielnie' });
const msgLacz = M('Se scrie într-un singur cuvânt', 'Written as one word', { pl: 'Piszemy łącznie' });
const msgOrt = M('Formă greșită; scrierea corectă este alta', 'Misspelling; use the standard form', { pl: 'Błędna forma; poprawna pisownia jest inna' });
const msgPleo = M('Pleonasm', 'Redundant wording', { pl: 'Pleonazm (zbędne słowo)' });

const SZEDL = { po: 'po', wy: 'wy', przy: 'przy', do: 'do', ode: 'od', pode: 'pod', ze: 'z', we: 'w', prze: 'prze', obe: 'ob', nade: 'nad' };

const ZE_PO = L(`wiem wiesz wie wiemy wiecie wiedzą wiedział wiedziała wiedzieli wiedzieć myślę myślisz myśli myślimy myślał myślała myśleli
  sądzę sądzi sądził uważam uważa uważał uważała powiedział powiedziała powiedzieli powiem powie powiedzieć mówi mówię mówił mówiła mówią
  twierdzi twierdzę twierdził twierdziła wierzę wierzy wierzymy widzę widzi widać słyszałem słyszałam słyszał czuję czuje wiadomo
  prawda oczywiste możliwe szkoda nadzieję fakt znaczy oznacza sprawia sprawiło tego się`);
const PONIEWAZ_WYJATKI = L(`oraz ale lecz albo lub ani tylko jedynie wyłącznie głównie zwłaszcza szczególnie właśnie chyba może także również też
  nie dlatego innymi prostu wszystkim częściowo prawdopodobnie zapewne pewnie chociażby choćby nawet jeśli jeżeli gdy kiedy aby żeby
  który która które którzy zarówno jak raczej przecież jednak natomiast zaś więc zatem tym bardziej dopiero już jeszcze wtedy tak
  czy podobno ponoć przykład ewentualnie ściślej raczej`);
const KROTKIE_OK = L('się go mu ją mi');

export const plRules = [
  fixTable('PL_PISOWNIA_ROZDZIELNA', 'spelling', [
    [/\bnapewno\b/giu, 'na pewno', msgRozdz],
    [/\bnarazie\b/giu, 'na razie', msgRozdz],
    [/\bwog[óu]le\b/giu, 'w ogóle', msgRozdz],
    [/\bw ogule\b/giu, 'w ogóle', msgOrt],
    [/\bpoprostu\b/giu, 'po prostu', msgRozdz],
    [/\bconajmniej\b/giu, 'co najmniej', msgRozdz],
    [/\bwkońcu\b/giu, 'w końcu', msgRozdz],
    [/\bodrazu\b/giu, 'od razu', msgRozdz],
    [/\bwrazie\b/giu, 'w razie', msgRozdz],
    [/\bnaogół\b/giu, 'na ogół', msgRozdz],
    [/\bnie(wiem|mam|chcę|chce|mogę)\b/giu, (m) => `nie ${m[1]}`, msgRozdz],
    [/\bprzedewszystkim\b/giu, 'przede wszystkim', msgRozdz],
    [/\bna ?codzień\b/giu, 'na co dzień', msgRozdz],
    [/\b[sz]powrotem\b/giu, 'z powrotem', msgRozdz],
    [/\bpozatym\b|\bpo za tym\b/giu, 'poza tym', msgRozdz],
    [/\bdowidzenia\b/giu, 'do widzenia', msgRozdz],
    [/\bdozobaczenia\b/giu, 'do zobaczenia', msgRozdz],
  ], { autofix: true }),

  fixTable('PL_PISOWNIA_LACZNA', 'spelling', [
    [/\bw śród\b/giu, 'wśród', msgLacz],
    [/\bna przeciwko\b/giu, 'naprzeciwko', msgLacz],
    [/\bna przeciw\b/giu, 'naprzeciw', msgLacz],
    [/\bz przed\b/giu, 'sprzed', msgLacz],
    [/\bz pod\b/giu, 'spod', msgLacz],
    [/\bz nad\b(?! wyraz\b)/giu, 'znad', msgLacz],
    [/\bz poza\b/giu, 'spoza', msgLacz],
    [/\bz pośród\b/giu, 'spośród', msgLacz],
    [/\bz pomiędzy\b/giu, 'spomiędzy', msgLacz],
    [/\bpo mału\b/giu, 'pomału', msgLacz],
    [/\bdo okoła\b/giu, 'dookoła', msgLacz],
    [/\bz tąd\b|\bztąd\b/giu, 'stąd', msgLacz],
    [/\bz kąd\b|\bzkąd\b/giu, 'skąd', msgLacz],
  ], { autofix: true }),

  fixTable('PL_ORTOGRAFIA', 'spelling', [
    [/\bwziąść\b/giu, 'wziąć', msgOrt],
    [/\b(w|wy|prze|za|do|od|roz|po)łancz(\p{L}+)\b/giu, (m) => `${m[1]}łącz${m[2]}`, msgOrt],
    [/\b(nie)?przekonywując(\p{L}+)\b/giu, (m) => `${m[1] || ''}przekonując${m[2]}`, msgOrt],
    [/\bpojedyńcz(\p{L}+)\b/giu, (m) => `pojedyncz${m[1]}`, msgOrt],
    [/\borginaln(\p{L}+)\b/giu, (m) => `oryginaln${m[1]}`, msgOrt],
    [/\bchociarz\b/giu, 'chociaż', msgOrt],
    [/\bżadk(o|i|a|ie|ą|ich|im|iego|iej)\b/giu, (m) => `rzadk${m[1]}`, msgOrt],
    [/\bswetr\b/giu, 'sweter', msgOrt],
    [/\b(by|przy)najmiej\b/giu, (m) => `${m[1]}najmniej`, msgOrt],
    [/\bdopuki\b/giu, 'dopóki', msgOrt],
  ], { autofix: true }),

  fixTable('PL_GRAMATYKA', 'grammar', [
    [
      /\b(po|wy|przy|do|ode|pode|ze|we|prze|obe|nade)szł(em|eś)\b/giu,
      (m) => `${SZEDL[m[1].toLowerCase()]}szedł${m[2]}`,
      M('Forma de masculin este „-szedłem / -szedłeś”', 'The masculine form is “-szedłem / -szedłeś”', { pl: 'W rodzaju męskim: „-szedłem”, „-szedłeś”' }),
    ],
    [/\bw każdym bądź razie\b/giu, 'w każdym razie', M('Contaminare: „w każdym razie” sau „bądź co bądź”', 'Blend of “w każdym razie” and “bądź co bądź”', { pl: 'Kontaminacja: „w każdym razie” albo „bądź co bądź”' })],
    [/\bw cudzysłowiu\b/giu, 'w cudzysłowie', M('Forma corectă: „w cudzysłowie”', 'The standard form is “w cudzysłowie”', { pl: 'Poprawnie: „w cudzysłowie”' })],
    [/\bpółtorej (roku|miesiąca|tygodnia|dnia|metra|kilograma|litra|kilometra)\b/giu, (m) => `półtora ${m[1]}`, M('Cu masculin/neutru: „półtora”', 'With masculine/neuter nouns: “półtora”', { pl: 'Z rzeczownikiem męskim lub nijakim: „półtora”' })],
    [/\bpółtora (godziny|minuty|sekundy|doby|tony|szklanki|łyżki|butelki|mili)\b/giu, (m) => `półtorej ${m[1]}`, M('Cu feminin: „półtorej”', 'With feminine nouns: “półtorej”', { pl: 'Z rzeczownikiem żeńskim: „półtorej”' })],
    [/\bbardziej (lepsz|gorsz|większ|mniejsz|wyższ|niższ|dłuższ|krótsz|starsz|młodsz)(\p{L}+)\b/giu, (m) => `${m[1]}${m[2]}`, M('Comparativ dublu', 'Double comparative', { pl: 'Podwójne stopniowanie' })],
    [/\bte (dziecko|okno|miasto|słowo|zdjęcie|miejsce|pytanie|zadanie|zdanie|mieszkanie|auto|pole|jezioro|biuro)\b/giu, (m) => `to ${m[1]}`, M('Cu substantiv neutru la singular: „to”', 'With a neuter singular noun: “to”', { pl: 'Z rzeczownikiem nijakim w lp.: „to”' })],
  ]),

  commaRule('PL_PRZECINEK_ZE', 'że', (w) => ZE_PO.has(w), M('Virgulă înainte de „że”', 'Put a comma before “że”', { pl: 'Przed spójnikiem „że” stawiamy przecinek' })),
  commaRule(
    'PL_PRZECINEK_PONIEWAZ',
    'ponieważ|gdyż',
    unlessAfter(PONIEWAZ_WYJATKI, KROTKIE_OK),
    M('Virgulă înaintea conjuncției cauzale', 'Put a comma before the causal conjunction', { pl: 'Przed „ponieważ / gdyż” stawiamy przecinek' }),
  ),

  // Miesiące i dni małą literą – tylko w pewnym kontekście: pełna data z rokiem, „w Poniedziałek”.
  // (Wielka litera bywa poprawna: ul. 3 Maja, Święto 1 Maja, Grudzień ’70, Niedziela Palmowa, nazwiska Maj, Sobota.)
  lowerNameRule(
    'PL_MIESIACE_DNI',
    [
      [/(?<![\p{L}\p{N}_])(\d{1,2} )(Stycznia|Lutego|Marca|Kwietnia|Maja|Czerwca|Lipca|Sierpnia|Września|Października|Listopada|Grudnia)(?= (?:1\d|20)\d{2}(?![\p{L}\p{N}_]))/gu, true],
      [/(?<![\p{L}\p{N}_])([Ww]e? )(Poniedziałek|Wtorek|Środę|Czwartek|Piątek|Sobotę|Niedzielę)(?![\p{L}\p{N}_])(?! \p{Lu})/gu, false],
    ],
    M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { pl: 'Nazwy miesięcy i dni tygodnia piszemy małą literą' }),
  ),

  yearRangeRule('PL_ZAKRES_LAT', M('Interval de ani: folosiți linia de pauză (–)', 'Year range: use an en dash (–)', { pl: 'W zakresach lat stosujemy półpauzę (–), nie dywiz' })),

  quotesRule('PL_CUDZYSLOW', '„', '”', M('Ghilimelele poloneze sunt „…”', 'Polish quotation marks are „…”', { pl: 'Polski cudzysłów to „…”' })),

  fixTable('PL_PLEONAZM', 'style', [
    [/\b(okres\p{L}*) czasu\b/giu, (m) => m[1], msgPleo],
    [/\b(fakt\p{L}*) autentyczn\p{L}+\b/giu, (m) => m[1], msgPleo],
    [/\b(akwen\p{L}*) wodn\p{L}+\b/giu, (m) => m[1], msgPleo],
    [/\b(cof\p{L}+ się) do tyłu\b/giu, (m) => m[1], msgPleo],
    [/\b(kontynu\p{L}+) dalej\b/giu, (m) => m[1], msgPleo],
    [/\b(spad\p{L}+) w dół\b/giu, (m) => m[1], msgPleo],
    [/\bw dniu dzisiejszym\b/giu, 'dzisiaj', M('Formulă birocratică: „dzisiaj”', 'Officialese: prefer “dzisiaj”', { pl: 'Kancelaryzm; prościej: „dzisiaj”' })],
    [/\bna dzień dzisiejszy\b/giu, 'obecnie', M('Formulă birocratică: „obecnie”', 'Officialese: prefer “obecnie”', { pl: 'Kancelaryzm; prościej: „obecnie”, „dziś”' })],
    [/\bnajbardziej optymaln(\p{L}+)\b/giu, (m) => `optymaln${m[1]}`, M('„optymalny” este deja superlativ', '“optymalny” is already a superlative', { pl: '„Optymalny” nie podlega stopniowaniu' })],
    [/\b(we?) miesiącu (styczniu|lutym|marcu|kwietniu|maju|czerwcu|lipcu|sierpniu|wrześniu|październiku|listopadzie|grudniu)\b/giu, (m) => `${m[2].toLowerCase() === 'wrześniu' ? 'we' : 'w'} ${m[2]}`, msgPleo],
  ], { pr: 4 }),

  abbrDotRule(
    'PL_SKROTY',
    'np itd itp tzw tzn tj',
    M('Abrevierea se scrie cu punct', 'This abbreviation takes a full stop', { pl: 'Po tym skrócie stawiamy kropkę' }),
    null,
    (ctx) => {
      // „wg” kończy się ostatnią literą wyrazu „według” → bez kropki
      scan(ctx, /(?<![\p{L}\p{N}_])([Ww]g)\.(?= [\p{L}\p{N}])/gu, (m) => ({
        offset: m.index,
        length: m[0].length,
        rep: [m[1]],
        msg: M('„wg” se scrie fără punct', '“wg” takes no full stop', { pl: 'Skrót „wg” piszemy bez kropki' }),
        autofix: true,
      }));
    },
  ),
];
