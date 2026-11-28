// Magyar szabálycsomag az ERATA számára – saját megfogalmazás (clean-room), a magyar helyesírás szabályai
// (AkH. 12. kiadás) ismerete alapján; más helyesírás-ellenőrzők szabályai, listái vagy adatai nélkül.
// Pachet de reguli pentru maghiară: puține reguli, de înaltă precizie; mesajele sunt în ro/en/hu.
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

export const huPack = {
  abbr: L('stb kb pl ill ún vö dr id ifj özv kft bt zrt nyrt db ft évf hrsz tel krt fszt jan febr márc ápr jún júl aug szept okt nov dec'),
  repeatOk: L('az hogy'),
};

const HONAP = 'január|február|március|április|május|június|július|augusztus|szeptember|október|november|december';
const HONAP_RE = new RegExp(`^(?:${HONAP})(?:ban|ben|i|ig|tól|től|ra|re|ában|ében)?$`, 'u');
const NAP_RE = /^(?:hétfő|kedd|szerda|szerdá|csütörtök|péntek|szombat|vasárnap)(?:n|en|on|ön|i|ig|tól|től|ra|re)?$/u;
const HONAP_ELOTT = new RegExp(`(?:${HONAP}) $`, 'iu');

const msgIras = M('Formă greșită; scrierea corectă este alta', 'Misspelling; use the standard form', { hu: 'Hibás alak; a helyes írásmód más' });
const msgLyJ = M('Confuzie j/ly', 'j/ly confusion', { hu: 'A j és az ly tévesztése' });

// „hogy” după aceste cuvinte introduce mereu o subordonată (indiferent dacă înseamnă „că” sau „cum”) → virgulă.
const HOGY_ELOTT = L(`tudom tudod tudja tudjuk tudjátok tudják tudtam tudtad tudta tudtuk tudták tudni
  hiszem hiszed hiszi hisszük hiszik hittem hitte gondolom gondolod gondolja gondoljuk gondolják gondoltam gondolta gondolták
  remélem reméled reméli reméljük remélik reméltem mondom mondod mondja mondják mondtam mondtad mondta mondtuk mondták
  látom látod látja látjuk látják láttam látta hallom hallottam hallotta érzem érzed érzi éreztem
  örülök örülsz örül örülünk örültem sajnálom sajnálja szeretném szeretnéd szeretné szeretnénk akarom akarod akarja akartam
  kérem kérlek kéri kérte félek írta állítja kiderült tűnik bánom észrevettem megígérte megígérem elmondta megmondta megtudtam
  lehet kár biztos fontos`);

// Etichete de tipul „A épület”, „a oldal” (litera a ca nume), unde „a” nu este articol.
const CIMKE = /^(?:épület|osztály|oldal|opció|eset|együttes|ajtó|állomás|övezet|ütem|alak|ábra|elem|ág|él|érték|együttható|állítás|esemény|és|is|illetve|avagy)/u;

export const huRules = [
  fixTable('HU_HELYESIRAS', 'spelling', [
    [/\bmégegyszer\b/giu, 'még egyszer', msgIras],
    [/\bmégegy\b/giu, 'még egy', msgIras],
    [/\blessz\b/giu, 'lesz', msgIras],
    [/\bmindíg\b/giu, 'mindig', msgIras],
    [/\bnyílván(\p{L}*)\b/giu, (m) => `nyilván${m[1]}`, msgIras],
    [/\bkiváncsi(\p{L}*)\b/giu, (m) => `kíváncsi${m[1]}`, msgIras],
    [/\bszivesen\b/giu, 'szívesen', msgIras],
    [/\bkülömb(\p{L}*)\b/giu, (m) => `különb${m[1]}`, msgIras],
    [/\bdícsér(\p{L}*)\b/giu, (m) => `dicsér${m[1]}`, msgIras],
    [/\bbíztos(\p{L}*)\b/giu, (m) => `biztos${m[1]}`, msgIras],
    [/\bhírdet(\p{L}*)\b/giu, (m) => `hirdet${m[1]}`, msgIras],
    [/\bútál(\p{L}*)\b/giu, (m) => `utál${m[1]}`, msgIras],
    [/\bszervíz(\p{L}*)\b/giu, (m) => `szerviz${m[1]}`, msgIras],
    [/\bkultúrális(\p{L}*)\b/giu, (m) => `kulturális${m[1]}`, msgIras],
    [/\bjó(napot|reggelt|estét|éjszakát|éjt)\b/giu, (m) => `jó ${m[1]}`, msgIras],
    [/\bvalósz(?:ín[uü]|in[űuü])leg\b/giu, 'valószínűleg', msgIras],
    [/\blégyszíves\b/giu, 'légy szíves', msgIras],
    [/\bakkoris\b/giu, 'akkor is', msgIras],
    [/\belősször\b/giu, 'először', msgIras],
    [/\bhigyj(\p{L}*)\b/giu, (m) => `higgy${m[1]}`, msgIras],
    [/\bjösz\b/giu, 'jössz', msgIras],
    [/\bjátsza\b/giu, 'játssza', msgIras],
    [/\bteccik\b/giu, 'tetszik', msgIras],
    [/\b(semmi|minden) képp(en)?\b/giu, (m) => `${m[1]}képp${m[2] || ''}`, msgIras],
  ], { autofix: true }),

  fixTable('HU_LY_J', 'spelling', [
    [/\bojan(\p{L}*)\b/giu, (m) => `olyan${m[1]}`, msgLyJ],
    [/\bijen(\p{L}*)\b/giu, (m) => `ilyen${m[1]}`, msgLyJ],
    [/\bmijen(\p{L}*)\b/giu, (m) => `milyen${m[1]}`, msgLyJ],
    [/\bkomoj(\p{L}*)\b/giu, (m) => `komoly${m[1]}`, msgLyJ],
    [/\bkiráj(\p{L}*)\b/giu, (m) => `király${m[1]}`, msgLyJ],
    [/\bszabáj(\p{L}*)\b/giu, (m) => `szabály${m[1]}`, msgLyJ],
    [/\bveszéj(\p{L}*)\b/giu, (m) => `veszély${m[1]}`, msgLyJ],
    [/\btavaj(\p{L}*)\b/giu, (m) => `tavaly${m[1]}`, msgLyJ],
    [/\bhüje(\p{L}*)\b/giu, (m) => `hülye${m[1]}`, msgLyJ],
    [/\bsújos(\p{L}*)\b/giu, (m) => `súlyos${m[1]}`, msgLyJ],
    [/\bfojó(\p{L}*)\b/giu, (m) => `folyó${m[1]}`, msgLyJ],
    [/\bfojamat(\p{L}*)\b/giu, (m) => `folyamat${m[1]}`, msgLyJ],
    [/\bgója(\p{L}*)\b/giu, (m) => `gólya${m[1]}`, msgLyJ],
    [/\bmuszály\b/giu, 'muszáj', msgLyJ],
    [/\bpapagály(\p{L}*)\b/giu, (m) => `papagáj${m[1]}`, msgLyJ],
  ], { autofix: true }),

  // Articolul hotărât: „a” înaintea unei vocale → „az”.
  rule('HU_NEVELO_A_AZ', 'grammar', (ctx) => {
    const w = ctx.words;
    for (let i = 0; i + 1 < w.length; i++) {
      const a = w[i];
      const n = w[i + 1];
      if ((a.text !== 'a' && a.text !== 'A') || n.type !== 'word' || ctx.text.slice(a.end, n.start) !== ' ') continue;
      if (n.text.length < 3 || !/^[aáeéiíoóöőuúüű]/u.test(n.text) || CIMKE.test(n.text) || !ctx.spell(n.text)) continue;
      const before = ctx.text.slice(Math.max(0, a.start - 6), a.start);
      if (/[\d.)\-'’„"(]\s?$/u.test(before) || /(?:^|[^\p{L}])az $/iu.test(before)) continue; // „3. a osztály”, „az a él”
      ctx.add({
        offset: a.start,
        length: 1,
        rep: [a.text === 'A' ? 'Az' : 'az'],
        msg: M('Înaintea unei vocale, articolul este „az”', 'Before a vowel the definite article is “az”', { hu: 'Magánhangzó előtt a névelő „az”' }),
      });
    }
  }),

  commaRule(
    'HU_VESSZO_HOGY',
    'hogy',
    (w) => HOGY_ELOTT.has(w),
    M('Virgulă înainte de „hogy”', 'Put a comma before “hogy”', { hu: 'A „hogy” kötőszó elé vessző kell' }),
  ),
  commaRule(
    'HU_VESSZO_HANEM',
    'hanem',
    (w) => w !== 'de' && w !== 'és',
    M('Virgulă înainte de „hanem”', 'Put a comma before “hanem”', { hu: 'A „hanem” kötőszó elé vessző kell' }),
  ),

  // Luni și zile: cu literă mică în interiorul propoziției.
  rule('HU_HONAP_NAP_KISBETU', 'grammar', (ctx) => {
    const w = ctx.words;
    for (let i = 0; i < w.length; i++) {
      const t = w[i].text;
      const lower = t.toLowerCase();
      if (t === lower || t === t.toUpperCase() || !(HONAP_RE.test(lower) || NAP_RE.test(lower))) continue;
      const before = ctx.text.slice(Math.max(0, w[i].start - 16), w[i].start);
      const trimmed = before.replace(/[ \t ]+$/u, '');
      const afterYear = /(?:^|\D)\d{4}\.$/u.test(trimmed);
      if (!afterYear && (!trimmed || /[\n\r.!?…:;„“”"'’»«—–\-(\[•*·|/>]$/u.test(trimmed))) continue; // început de propoziție, rând, citat
      const after = ctx.text.slice(w[i].end, w[i].end + 16);
      if (/^ \p{Lu}/u.test(after) || /^ \d{1,2}\. (?:utca|tér|út|körút|sétány|köz|park|híd)/u.test(after)) continue; // nume propriu, stradă
      ctx.add({
        offset: w[i].start,
        length: t.length,
        rep: [lower],
        msg: M('Lunile și zilele se scriu cu literă mică', 'Months and weekdays are lowercase', { hu: 'A hónapok és a napok nevét kisbetűvel írjuk' }),
      });
    }
  }),

  // Dată: după an se pune punct când urmează luna și ziua (2024. március 15.).
  rule('HU_DATUM_EVSZAM_PONT', 'punctuation', (ctx) => {
    const re = new RegExp(`(?<![\\p{L}\\p{N}_.\\-–/])([12]\\d{3}) (${HONAP}) (\\d{1,2})(?!\\d)`, 'giu');
    scan(ctx, re, (m) => ({
      offset: m.index,
      length: m[1].length,
      rep: [`${m[1]}.`],
      msg: M('În date, după an se pune punct', 'In dates the year is followed by a full stop', { hu: 'Keltezésben az évszám után pont áll' }),
      autofix: true,
    }));
  }),

  // Dată cu sufix: 15-én, nu 15.-én.
  rule('HU_DATUM_RAG', 'punctuation', (ctx) => {
    scan(ctx, /(?<![\p{L}\p{N}_.])(\d{1,2})\.-(án|én|jén|i|ei|ai|jei|ig)(?![\p{L}\p{N}_])/giu, (m) => {
      const date = /^(?:án|én|jén)$/iu.test(m[2]) || HONAP_ELOTT.test(ctx.text.slice(Math.max(0, m.index - 12), m.index));
      if (!date) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [`${m[1]}-${m[2]}`],
        msg: M('În date, sufixul se leagă fără punct (15-én)', 'In dates the suffix is attached without the full stop (15-én)', { hu: 'Toldalékos napszám után nincs pont (15-én)' }),
        autofix: true,
      };
    });
  }),

  abbrDotRule(
    'HU_ROVIDITES_PONT',
    'stb kb ún vö',
    M('Abrevierea se scrie cu punct', 'This abbreviation takes a full stop', { hu: 'A rövidítés után pont áll' }),
    (m, ctx) => {
      if (m[0].toLowerCase() !== 'kb') return true;
      // „kb” poate fi și kilobit („100 kb/s”): cerem să urmeze un cuvânt/număr și să nu fie precedat de număr
      return !/\d\s?$/u.test(ctx.text.slice(Math.max(0, m.index - 2), m.index)) && /^ [\p{L}\p{N}]/u.test(ctx.text.slice(m.index + 2, m.index + 4));
    },
  ),

  yearRangeRule('HU_EVSZAM_NAGYKOTOJEL', M('Interval de ani: folosiți linia de pauză (–)', 'Year range: use an en dash (–)', { hu: 'Évszámok között nagykötőjel (–) áll' })),

  quotesRule('HU_IDEZOJEL', '„', '”', M('Ghilimelele maghiare sunt „…”', 'Hungarian quotation marks are „…”', { hu: 'A magyar idézőjel: „…”' })),

  fixTable('HU_PLEONAZMUS', 'style', [
    [/\bde viszont\b/giu, 'viszont', M('Pleonasm: „de viszont”', 'Redundant: “de viszont”', { hu: 'Szószaporítás: „de viszont”' })],
    [/\b(?:(a) )?legoptimálisabb(an)?\b/giu, (m) => `${m[1] ? 'az ' : ''}optimális${m[2] || ''}`, M('„optimális” este deja superlativ', '“optimális” is already a superlative', { hu: 'Az „optimális” nem fokozható' })],
    [/\b(?:(a) )?legideálisabb(an)?\b/giu, (m) => `${m[1] ? 'az ' : ''}ideális${m[2] || ''}`, M('„ideális” nu are grade de comparație', '“ideális” is not gradable', { hu: 'Az „ideális” nem fokozható' })],
  ], { pr: 4 }),
];
