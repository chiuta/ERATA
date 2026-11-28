// Regeln für Deutsch, original für ERATA verfasst (Clean-Room: aus der Kenntnis der amtlichen
// Rechtschreibung von 1996/2006 formuliert, ohne Rückgriff auf fremde Regelwerke oder Wortlisten).
// Norm: bundesdeutscher/österreichischer Standard mit ß; reine ss-Schreibung (Schweiz) wird nie beanstandet.
import { M, rule, scan, matchCase, tableRule, wordBefore, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));
export const dePack = {
  abbr: L('z.b d.h u.a usw bzw ca nr dr prof str vgl evtl ggf inkl z b d h u a o ä s abs art bd hrsg jh mio mrd tel zzgl exkl max min sog geb gez einschl allg bspw dipl ing med rer nat jur phil habil univ hr ff aufl abb tab anm kap std sek verf vorm nachm zus mtl jährl wg etc'),
  repeatOk: L('haben sein wir sie das die der ja nein nee so nur noch immer bitte nie ganz sehr'),
};

// ---- Hilfslisten ----
const MONTHS = 'januar februar märz april mai juni juli august september oktober november dezember'.split(' ');
const DAYS = 'montag dienstag mittwoch donnerstag freitag samstag sonnabend sonntag'.split(' ');
const UPPER = new Set([...MONTHS, ...DAYS]);

// Wörter, vor denen (statt vor der Konjunktion) das Komma steht oder nach denen es freigestellt ist:
// „…, so dass“, „…, ohne dass“, „… und dass“, „vorausgesetzt(,) dass“, „im Fall(,) dass“ usw.
const KEIN_KOMMA_NACH = L(
  'so als ohne anstatt statt außer nur und oder aber sondern auch denn kaum bloß besonders allem insbesondere zumal vorausgesetzt angenommen ' +
    'geschweige namentlich nämlich also selbst gerade erst nicht eben schon allein einfach vielleicht wohl zumindest höchstens wie doch sowie ' +
    'weder noch entweder fall falle dessen ja nein vermutlich wahrscheinlich teils weil obwohl dass wenn ob',
);

const SS_STAMM =
  'muß|mußt|mußte|mußten|mußtest|müßte|müßten|müßtest|läßt|laß|laßt|iß|ißt|eßt|naß|blaß|bißchen|wußte|wußten|wußtest|gewußt|wüßte|wüßten|' +
  'paßt|paßte|gepaßt|faßt|faßte|gefaßt|bewußt|unbewußt|häßlich|rußland|paß|reisepaß|engpaß|baß|kompromiß|schloß|rußlands';
const SS_ENDE = 'schluß|fluß|schuß|guß|nuß|kuß|riß|biß|faß|haß|prozeß|streß|kongreß|genuß';

const DE = (ro, en, de) => M(ro, en, { de });

export const deRules = [
  tableRule('DE_GRAMMATIK', 'grammar', [
    [/\bdaß\b/giu, 'dass', DE('Ortografia actuală: „dass”', 'Current spelling: “dass”', 'Neue Rechtschreibung: „dass“'), 'DE_DASS_ALT'],
    [
      new RegExp(`\\b(?:${SS_STAMM}|\\p{L}*(?:${SS_ENDE})|miß(?=\\p{Ll}{3})\\p{L}*|bewußt\\p{L}+|häßlich\\p{L}+)\\b`, 'giu'),
      (m) => m[0].replace(/ß/g, 'ss'),
      DE('După vocală scurtă se scrie „ss”', 'After a short vowel write “ss”', 'Nach kurzem Vokal schreibt man „ss“'),
      'DE_SS',
    ],
    [
      /\b(ich glaube|ich denke|ich weiß|ich hoffe|ich finde|ich meine|er sagt|sie sagt|es scheint|es ist klar|es stimmt), das (ich|du|er|sie|wir|ihr|man)\b/giu,
      (m) => m[0].replace(/, das /i, ', dass '),
      DE('După verbe de tipul „a crede/a spune” urmează conjuncția „dass”', 'The conjunction “dass” follows verbs of thinking/saying', 'Nach „glauben/sagen …“ steht die Konjunktion „dass“'),
    ],
  ]),

  rule('DE_ANREDE', 'grammar', (ctx) => {
    for (const w of ctx.words) {
      if (w.text !== 'sie' && w.text !== 'ihnen' && w.text !== 'ihr') continue;
      const prev = ctx.text.slice(Math.max(0, w.start - 12), w.start);
      if (/(Haben|Können|Möchten|Werden|Müssen|Sind|Würden) $/.test(prev) && w.text === 'sie') {
        ctx.add({
          offset: w.start,
          length: 3,
          rep: ['Sie'],
          msg: DE('Pronumele de politețe se scrie cu majusculă', 'The formal “Sie” is capitalised', 'Höfliche Anrede wird großgeschrieben'),
        });
      }
    }
  }),

  // Komma vor eindeutigen unterordnenden Konjunktionen (§ 74 der amtlichen Regelung)
  rule('DE_KOMMA_NEBENSATZ', 'punctuation', (ctx) => {
    scan(ctx, /(?<=[\p{L}\p{N}]) (dass|weil|obwohl|sodass)\b/gu, (m) => {
      if (ctx.protectedAt(m.index)) return null;
      const prev = wordBefore(ctx, m.index + 1);
      if (!prev || prev.end !== m.index) return null;
      if (KEIN_KOMMA_NACH.has(prev.text.toLowerCase())) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [`, ${m[1]}`],
        msg: DE(`Virgulă obligatorie înainte de „${m[1]}”`, `A comma is required before “${m[1]}”`, `Vor „${m[1]}“ steht ein Komma`),
      };
    });
  }),

  tableRule('DE_GETRENNT_ZUSAMMEN', 'spelling', [
    [/\bgarnicht(s?)\b/giu, (m) => `gar nicht${m[1]}`, DE('Se scrie separat: „gar nicht”', 'Written as two words: “gar nicht”', '„gar nicht“ schreibt man getrennt')],
    [/\bgarkein(e[nmrs]?)?\b/giu, (m) => `gar kein${m[1] || ''}`, DE('Se scrie separat: „gar kein”', 'Written as two words: “gar kein”', '„gar kein“ schreibt man getrennt')],
    [/\baufjedenfall\b/giu, () => 'auf jeden Fall', DE('Se scrie în trei cuvinte: „auf jeden Fall”', 'Three words: “auf jeden Fall”', '„auf jeden Fall“ schreibt man getrennt')],
    [/\baufkeinenfall\b/giu, () => 'auf keinen Fall', DE('Se scrie în trei cuvinte: „auf keinen Fall”', 'Three words: “auf keinen Fall”', '„auf keinen Fall“ schreibt man getrennt')],
    [/\baufeinmal\b/giu, () => 'auf einmal', DE('Se scrie separat: „auf einmal”', 'Two words: “auf einmal”', '„auf einmal“ schreibt man getrennt')],
    [/\bvorallem\b/giu, () => 'vor allem', DE('Se scrie separat: „vor allem”', 'Two words: “vor allem”', '„vor allem“ schreibt man getrennt')],
    [/\bnocheinmal\b/giu, () => 'noch einmal', DE('Se scrie separat: „noch einmal”', 'Two words: “noch einmal”', '„noch einmal“ schreibt man getrennt')],
    [/\bzumbeispiel\b/giu, () => 'zum Beispiel', DE('Se scrie separat: „zum Beispiel”', 'Two words: “zum Beispiel”', '„zum Beispiel“ schreibt man getrennt')],
    [/\bausversehen\b/giu, () => 'aus Versehen', DE('Se scrie separat: „aus Versehen”', 'Two words: “aus Versehen”', '„aus Versehen“ schreibt man getrennt')],
    [/\bdesweiteren\b/giu, () => 'des Weiteren', DE('Se scrie separat: „des Weiteren”', 'Two words: “des Weiteren”', '„des Weiteren“ schreibt man getrennt und groß')],
    [/\bdesöfteren\b/giu, () => 'des Öfteren', DE('Se scrie separat: „des Öfteren”', 'Two words: “des Öfteren”', '„des Öfteren“ schreibt man getrennt und groß')],
    [/\bwieviel(e[nr]?)?\b/giu, (m) => `wie viel${m[1] || ''}`, DE('Se scrie separat: „wie viel”', 'Two words: “wie viel”', '„wie viel“ schreibt man getrennt')],
    [/\bzuviel(e)?\b/gu, (m) => `zu viel${m[1] || ''}`, DE('Se scrie separat: „zu viel”', 'Two words: “zu viel”', '„zu viel“ schreibt man getrennt')],
    [/\bzuwenig(e)?\b/gu, (m) => `zu wenig${m[1] || ''}`, DE('Se scrie separat: „zu wenig”', 'Two words: “zu wenig”', '„zu wenig“ schreibt man getrennt')],
    [/\birgend (jemand(?:e[nm])?|etwas)\b/giu, (m) => `irgend${m[1]}`, DE('Se scrie legat: „irgendjemand”, „irgendetwas”', 'One word: “irgendjemand”, “irgendetwas”', '„irgendjemand“ und „irgendetwas“ schreibt man zusammen')],
  ]),

  tableRule('DE_SCHREIBUNG', 'spelling', [
    [/\bstandart(?!e)(\p{L}*)\b/giu, (m) => `standard${m[1]}`, DE('Corect: „Standard” (cu d)', 'Correct: “Standard” (with d)', 'Richtig: „Standard“ (mit d)')],
    [/\bwieder(spiegel|spr[uüoaei]|stand|ruf|leg)(\p{L}*)\b/giu, (m) => `wider${m[1]}${m[2]}`, DE('„wider” (= împotrivă) se scrie fără e', '“wider” (= against) has no e', '„wider“ (= gegen) schreibt man ohne e')],
    [/\bwiderhol(\p{L}*)\b/giu, (m) => `wiederhol${m[1]}`, DE('„wieder” (= din nou) se scrie cu ie', '“wieder” (= again) is spelt with ie', '„wieder“ (= erneut) schreibt man mit ie')],
    [/\bseperat(\p{L}*)\b/giu, (m) => `separat${m[1]}`, DE('Corect: „separat”', 'Correct: “separat”', 'Richtig: „separat“')],
    [/\bvorr?aus+ichtlich(\p{L}*)\b/giu, (m) => `voraussichtlich${m[1]}`, DE('Corect: „voraussichtlich”', 'Correct: “voraussichtlich”', 'Richtig: „voraussichtlich“')],
    [/\bvorraus(?!s?ichtlich)(\p{L}*)\b/giu, (m) => `voraus${m[1]}`, DE('Corect: „voraus” (un singur r)', 'Correct: “voraus” (one r)', 'Richtig: „voraus“ (mit einem r)')],
    [/\b(?:rythm|rhytm|rytm)(us|en|isch\p{L}*)\b/giu, (m) => `rhythm${m[1]}`, DE('Corect: „Rhythmus”', 'Correct: “Rhythmus”', 'Richtig: „Rhythmus“')],
    [/\baddress(e|en|ier\p{L}*)\b/giu, (m) => `adress${m[1]}`, DE('Corect: „Adresse” (un singur d)', 'Correct: “Adresse” (one d)', 'Richtig: „Adresse“ (mit einem d)')],
    [/\bagress(iv\p{L}*|ion\p{L}*)\b/giu, (m) => `aggress${m[1]}`, DE('Corect: „aggressiv”', 'Correct: “aggressiv”', 'Richtig: „aggressiv“ (mit gg)')],
    [/\bmaschiene(n?)\b/giu, (m) => `maschine${m[1]}`, DE('Corect: „Maschine”', 'Correct: “Maschine”', 'Richtig: „Maschine“')],
    [/\bnähmlich\b/giu, () => 'nämlich', DE('Corect: „nämlich” (fără h)', 'Correct: “nämlich” (no h)', 'Richtig: „nämlich“ (ohne h)')],
    [/\bziehmlich\b/giu, () => 'ziemlich', DE('Corect: „ziemlich” (fără h)', 'Correct: “ziemlich” (no h)', 'Richtig: „ziemlich“ (ohne h)')],
    [/\b(?:vieleicht|villeicht|vileicht)\b/giu, () => 'vielleicht', DE('Corect: „vielleicht”', 'Correct: “vielleicht”', 'Richtig: „vielleicht“')],
    [/\bwarscheinlich(\p{L}*)\b/giu, (m) => `wahrscheinlich${m[1]}`, DE('Corect: „wahrscheinlich”', 'Correct: “wahrscheinlich”', 'Richtig: „wahrscheinlich“')],
    [/\bentgültig(\p{L}*)\b/giu, (m) => `endgültig${m[1]}`, DE('Corect: „endgültig” (de la „Ende”)', 'Correct: “endgültig” (from “Ende”)', 'Richtig: „endgültig“ (von „Ende“)')],
    [/\borginal(\p{L}*)\b/giu, (m) => `original${m[1]}`, DE('Corect: „original”', 'Correct: “original”', 'Richtig: „original“')],
    [/\bgallerie(n?)\b/giu, (m) => `galerie${m[1]}`, DE('Corect: „Galerie” (un singur l)', 'Correct: “Galerie” (one l)', 'Richtig: „Galerie“ (mit einem l)')],
    [/\bterasse(n?)\b/giu, (m) => `terrasse${m[1]}`, DE('Corect: „Terrasse”', 'Correct: “Terrasse”', 'Richtig: „Terrasse“ (mit rr)')],
    [/\b(?:interress|intress(?=e|ant|ier))(\p{L}*)\b/giu, (m) => `interess${m[1]}`, DE('Corect: „Interesse”', 'Correct: “Interesse”', 'Richtig: „Interesse“')],
    [/\btolleran(z|t)(\p{L}*)\b/giu, (m) => `toleran${m[1]}${m[2]}`, DE('Corect: „Toleranz”', 'Correct: “Toleranz”', 'Richtig: „Toleranz“ (mit einem l)')],
    [/\blizens(\p{L}*)\b/giu, (m) => `lizenz${m[1]}`, DE('Corect: „Lizenz”', 'Correct: “Lizenz”', 'Richtig: „Lizenz“ (mit z)')],
    [/\bkommitee(s?)\b/giu, (m) => `komitee${m[1]}`, DE('Corect: „Komitee”', 'Correct: “Komitee”', 'Richtig: „Komitee“ (mit einem m)')],
    [/\breperatur(\p{L}*)\b/giu, (m) => `reparatur${m[1]}`, DE('Corect: „Reparatur”', 'Correct: “Reparatur”', 'Richtig: „Reparatur“')],
    [/\bprojezier(\p{L}*)\b/giu, (m) => `projizier${m[1]}`, DE('Corect: „projizieren”', 'Correct: “projizieren”', 'Richtig: „projizieren“')],
    [/\bbischen\b/giu, () => 'bisschen', DE('Corect: „bisschen”', 'Correct: “bisschen”', 'Richtig: „bisschen“')],
    [/\banderst\b/giu, () => 'anders', DE('Corect: „anders”', 'Correct: “anders”', 'Richtig: „anders“ (ohne t)')],
    [/\bhälst\b/giu, () => 'hältst', DE('Corect: „du hältst”', 'Correct: “du hältst”', 'Richtig: „du hältst“')],
    [/\bentgeld(\p{L}*)\b/giu, (m) => `entgelt${m[1]}`, DE('Corect: „Entgelt” (de la „gelten”)', 'Correct: “Entgelt” (from “gelten”)', 'Richtig: „Entgelt“ (von „gelten“)')],
    [/\btot(müde|ernst|krank|unglücklich|schick|sicher|traurig|langweilig)(\p{L}*)\b/giu, (m) => `tod${m[1]}${m[2]}`, DE('Întăritorul „tod-” se scrie cu d', 'The intensifier “tod-” is spelt with d', 'Verstärkendes „tod-“ schreibt man mit d')],
    [/\b(hobb|bab|part|hand)ies\b/giu, (m) => `${m[1]}ys`, DE('Pluralul german păstrează y: „-ys”', 'The German plural keeps the y: “-ys”', 'Im Deutschen bleibt das y im Plural erhalten: „-ys“')],
    [/\beinzigste([nmrs]?)\b/giu, (m) => `einzige${m[1]}`, DE('„einzig” nu are superlativ', '“einzig” has no superlative', '„einzig“ lässt sich nicht steigern')],
  ]),

  tableRule('DE_SEID_SEIT', 'grammar', [
    [
      /\bseid ((?:(?:einem|einer|zwei|drei|vier|fünf|zehn|vielen|einigen|wenigen|mehreren|\d+) )?(?:Jahr|Jahren|Monat|Monaten|Woche|Wochen|Tag|Tagen|Stunde|Stunden|Minuten)|gestern|vorgestern|langem|kurzem|wann|damals|jeher)\b/gu,
      (m) => `seit ${m[1]}`,
      DE('Prepoziția de timp este „seit” (cu t)', 'The temporal preposition is “seit” (with t)', 'Die Zeitangabe verlangt „seit“ (mit t)'),
    ],
    [
      /\bSeid ((?:(?:einem|einer|zwei|drei|vier|fünf|zehn|vielen|einigen|wenigen|mehreren|\d+) )?(?:Jahr|Jahren|Monat|Monaten|Woche|Wochen|Tag|Tagen|Stunde|Stunden|Minuten)|gestern|vorgestern|langem|kurzem|wann|damals|jeher)\b/gu,
      (m) => `Seit ${m[1]}`,
      DE('Prepoziția de timp este „seit” (cu t)', 'The temporal preposition is “seit” (with t)', 'Die Zeitangabe verlangt „seit“ (mit t)'),
    ],
  ]),

  rule('DE_ALS_WIE', 'grammar', (ctx) => {
    scan(
      ctx,
      /\b(besser|größer|kleiner|schneller|langsamer|älter|jünger|höher|länger|kürzer|schöner|teurer|billiger|stärker|schwächer|schlechter|schwerer|leichter|klüger|wärmer|kälter) wie\b(?! (?:auch|folgt|immer|üblich|gewohnt|geplant|bisher|schon|etwa|zuvor|gesagt|erwartet)\b)/giu,
      (m) => {
        const prev = wordBefore(ctx, m.index);
        if (prev && /^(?:ein|kein|mein|dein|sein|ihr|unser|euer)$/i.test(prev.text)) return null;
        return {
          offset: m.index,
          length: m[0].length,
          rep: [`${m[1]} als`],
          msg: DE('După comparativ se folosește „als”, nu „wie”', 'After a comparative use “als”, not “wie”', 'Nach dem Komparativ steht „als“, nicht „wie“'),
        };
      },
    );
  }),

  rule('DE_MONATE_TAGE', 'grammar', (ctx) => {
    for (const w of ctx.words) {
      if (!UPPER.has(w.text) || ctx.protectedAt(w.start)) continue;
      ctx.add({
        offset: w.start,
        length: w.text.length,
        rep: [w.text[0].toUpperCase() + w.text.slice(1)],
        msg: DE('Lunile și zilele săptămânii sunt substantive: se scriu cu majusculă', 'Months and weekdays are nouns and are capitalised', 'Monate und Wochentage sind Substantive und werden großgeschrieben'),
        autofix: w.text !== 'mai',
      });
    }
  }),

  tableRule('DE_TAGESZEIT', 'grammar', [
    [
      /\b([Hh]eute|[Gg]estern|[Vv]orgestern|[Üü]bermorgen|[Mm]orgen) (morgen|vormittag|mittag|nachmittag|abend|nacht)\b/gu,
      (m) => (/^morgen$/i.test(m[1]) && m[2] === 'morgen' ? m[0] : `${m[1]} ${m[2][0].toUpperCase()}${m[2].slice(1)}`),
      DE('Partea zilei după „heute/gestern/morgen” se scrie cu majusculă', 'Times of day after “heute/gestern/morgen” are capitalised', 'Tageszeiten nach „heute/gestern/morgen“ schreibt man groß'),
    ],
    [
      /\b([Gg]uten) (morgen|tag|abend|appetit)\b/gu,
      (m) => `${m[1]} ${m[2][0].toUpperCase()}${m[2].slice(1)}`,
      DE('Substantivul din formula de salut se scrie cu majusculă', 'The noun in the greeting is capitalised', 'Das Substantiv in der Grußformel schreibt man groß'),
    ],
    [
      /\b([Gg]ute) (nacht|besserung|reise)\b/gu,
      (m) => `${m[1]} ${m[2][0].toUpperCase()}${m[2].slice(1)}`,
      DE('Substantivul din formula de salut se scrie cu majusculă', 'The noun in the greeting is capitalised', 'Das Substantiv in der Grußformel schreibt man groß'),
    ],
  ]),

  tableRule('DE_GROSS_FEST', 'grammar', [
    [/\b([Ii]m) (voraus|nachhinein|grunde|klaren)\b/gu, (m) => `${m[1]} ${m[2][0].toUpperCase()}${m[2].slice(1)}`, DE('În această locuțiune substantivul se scrie cu majusculă', 'The noun in this fixed phrase is capitalised', 'In dieser festen Wendung schreibt man das Substantiv groß')],
    [/\b([Ii]m) großen und ganzen\b/gu, (m) => `${m[1]} Großen und Ganzen`, DE('Se scrie „im Großen und Ganzen”', 'Write “im Großen und Ganzen”', 'Man schreibt „im Großen und Ganzen“')],
    [/\b([Ii]n) bezug auf\b/gu, (m) => `${m[1]} Bezug auf`, DE('Se scrie „in Bezug auf”', 'Write “in Bezug auf”', 'Man schreibt „in Bezug auf“')],
    [/\b([Zz]u|[Nn]ach) hause\b/gu, (m) => `${m[1]} Hause`, DE('Se scrie „zu Hause”, „nach Hause”', 'Write “zu Hause”, “nach Hause”', 'Man schreibt „zu Hause“, „nach Hause“')],
    [/\b([Aa]us) versehen\b/gu, (m) => `${m[1]} Versehen`, DE('Se scrie „aus Versehen”', 'Write “aus Versehen”', 'Man schreibt „aus Versehen“')],
    [/\b([Jj]edes|[Zz]um|[Bb]eim) ((?:ersten|zweiten|dritten|letzten|nächsten|wiederholten) )?mal\b/gu, (m) => `${m[1]} ${m[2] || ''}Mal`, DE('Substantivul „Mal” se scrie cu majusculă', 'The noun “Mal” is capitalised', 'Das Substantiv „Mal“ schreibt man groß')],
    [/\b([Dd]es) öfteren\b/gu, (m) => `${m[1]} Öfteren`, DE('Se scrie „des Öfteren”', 'Write “des Öfteren”', 'Man schreibt „des Öfteren“')],
    [
      /\b([Ii]m) (allgemeinen|folgenden|wesentlichen|übrigen|einzelnen)(?=[.,;:!?]|$| (?:ist|sind|war|waren|wird|werden|wurde|wurden|hat|haben|kann|können|gilt|gelten)\b)/gu,
      (m) => `${m[1]} ${m[2][0].toUpperCase()}${m[2].slice(1)}`,
      DE('Adjectivul substantivizat se scrie cu majusculă', 'The nominalised adjective is capitalised', 'Das substantivierte Adjektiv schreibt man groß'),
    ],
  ]),

  tableRule('DE_APOSTROPH', 'spelling', [
    [
      /\b(Auto|Foto|Info|Handy|Video|Taxi|Pizza|Büro|Kino|Radio|Konto|Baby|Hobby|Party|Team|Job|Hotel|Snack|Ticket|Mail|Link|Tipp|Trick|PKW|LKW|CD|DVD|PC|AGB)['’`´]s\b/gu,
      (m) => `${m[1]}s`,
      DE('Pluralul și genitivul în -s se scriu fără apostrof', 'Plural and genitive -s take no apostrophe', 'Plural- und Genitiv-s stehen ohne Apostroph'),
    ],
    [
      /\b(für|auf|in|an|durch|um|über|unter|vor|hinter)['’`´]s\b/giu,
      (m) => `${m[1]}s`,
      DE('Contragerea prepoziției cu „das” se scrie fără apostrof', 'Preposition + “das” contractions take no apostrophe', 'Verschmelzungen wie „fürs“, „aufs“, „ins“ schreibt man ohne Apostroph'),
    ],
  ]),

  rule('DE_BIS_STRICH', 'typography', (ctx) => {
    const msg = DE('Pentru intervale se folosește linia de pauză (–), fără spații', 'Use an en dash (–) without spaces for ranges', 'Für „bis“ steht der Halbgeviertstrich (–) ohne Leerzeichen');
    const add = (m, a, b) => ({ offset: m.index, length: m[0].length, rep: [`${a}–${b}`], msg });
    scan(ctx, /(?<![\d.,:\-–])(\d{1,2}(?:[.:]\d{2})?)-(\d{1,2}(?:[.:]\d{2})?)(?= Uhr\b)/gu, (m) => (ctx.protectedAt(m.index) ? null : add(m, m[1], m[2])));
    scan(ctx, /(?<=(?:\bS\.|\bSeiten?|\bSeite) )(\d{1,4})-(\d{1,4})(?![\d\-–])/gu, (m) => (ctx.protectedAt(m.index) ? null : add(m, m[1], m[2])));
    scan(ctx, /(?<![\d\-–\/])(?<!\d\.)(1\d{3}|20\d{2})-(1\d{3}|20\d{2})(?![\d\-–\/]|\.\d)/gu, (m) => {
      if (ctx.protectedAt(m.index) || Number(m[2]) <= Number(m[1])) return null;
      if (/(?:Tel|Fax|Nr|ISBN|ISSN|PLZ)\.?:? ?$/i.test(textBefore(ctx.text, m.index, 12) + (ctx.text[m.index - 1] === ' ' ? ' ' : ''))) return null;
      return add(m, m[1], m[2]);
    });
  }),

  tableRule('DE_PLEONASMUS', 'style', [
    [/\b(bereits schon|schon bereits)\b/giu, () => 'bereits', DE('Pleonasm: „bereits” și „schon” înseamnă același lucru', 'Pleonasm: “bereits” and “schon” mean the same', 'Doppelung: „bereits“ und „schon“ bedeuten dasselbe')],
    [/\b(PIN|ISBN|IBAN|TAN)-Nummer(n?)\b/gu, (m) => (m[2] ? `${m[1]}s` : m[1]), DE('Pleonasm: N din abreviere înseamnă deja „Nummer”', 'Pleonasm: the N already stands for “number”', 'Doppelung: Das N steht bereits für „Nummer“')],
    [/\bHIV-Virus\b/gu, () => 'HI-Virus', DE('Pleonasm: V din HIV înseamnă deja „Virus”', 'Pleonasm: the V in HIV already means “virus”', 'Doppelung: Das V in HIV steht bereits für „Virus“')],
    [/\bLCD-Display(s?)\b/gu, (m) => `LC-Display${m[1]}`, DE('Pleonasm: D din LCD înseamnă deja „Display”', 'Pleonasm: the D in LCD already means “display”', 'Doppelung: Das D in LCD steht bereits für „Display“')],
  ]),
];
