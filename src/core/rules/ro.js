// Reguli pentru limba română, redactate original pentru ERATA (nu provin din alte corectoare).
import { M, rule, scan, matchCase, tableRule, wordBefore, wordAfter, textBefore } from './util.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));


// Cuvinte românești frecvente cu diacritice: folosite doar pentru a departaja sugestiile.
const FREQ = L(`și în că să când până după între această acest aceasta acestea așa față viață dimineață dimineața învăța învățământ școală școala
  școli școlii țară țara țări român română românia fără făcut făcea făcută două două ființă câte câți câteva cât mâine încă încât îți îmi își
  împreună înainte înapoi înăuntru întotdeauna întâi întâmplare întrebare întrebări îndoială începe început începutul încredere îmbunătăți
  mulțumesc mulțumim ție nouă mă pământ cuvânt cuvinte gând rând sânge vânt sfânt mânca mâncare mână mâini câine pâine râu zâmbet zâmbi înțelege
  înțeles înțelepciune țin ține ținut țesut șase șef școlar știu știi știe știm știți știință științific știri știre părere pădure părinți părți
  mărime măsură iată dată săptămână lună vară iarnă toamnă primăvară seară noapte oră număr numărul număra câștig câștigat puțin puțină puțini multă
  mulți totuși așadar oricât oricând răspuns răspunde rămâne rămas rămân părăsi călător călătorie căutare căuta căldură cărți cărare căsătorie
  sfârșit sfârși gândire gândit văd vedea văzut vânzare vând vândut tată mamă casă masă fată băiat băieți fete oameni țărani sătean oraș orașe
  în aceea acela aceia acelea alături acolo atât atâta atâția atâtea cărui cărei cărora căreia care mare mică bună rău rea frumoasă frumos
  mâncat băut băutură dată dăm dau dă dați vă vi li le ne mi ți și își îl ea ei ele noi voi sunt suntem sunteți era erau fost fi fiind
  pot poți poate putem puteți putea mai mult mulți multe tot toți toate fiecare oricine oricare nicio niciun nimic nimeni încolo încoace`);

export const roPack = {
  boost: (w) => (FREQ.has(w.toLowerCase()) ? 0.2 : 0),
  abbr: L(`dr dl dna nr str bd bl sc ap et jud loc prof conf lect ing ec av cca etc pag vol fig tel ex cf pt ct cod mun sect ședința
    asist drd ș.a d.p.d.v i.e inc srl sa sca scs dna ale univ com lit ibid op cit id dl dnei cod cap alin lit art tab tabel anexa nr`),
  repeatOk: L('nu da mai ba poate aproape încet bine foarte mult pas ce cine cum unde când tot hai ia iar hopa uite na tare departe cât'),
  /** Cedilă → virgulă, ca să fie verificat corect cuvântul. */
  normalize: (w) => w.replace(/ş/g, 'ș').replace(/ţ/g, 'ț').replace(/Ş/g, 'Ș').replace(/Ţ/g, 'Ț'),
  clitics: L('m n s l i ți ti v c d ne mi vi li și ni te se nu o a ai au am ar aș ați'),
  /** „s-a”, „m-am”, „într-un” — părțile separate prin cratimă. */
  hyphenOk(parts, spell) {
    return parts.every((p) => this.clitics.has(p.toLowerCase()) || spell(p)) && parts.some((p) => p.length > 0);
  },
};

const PRE_SA = L(`ca pentru fara fără vreau vrei vrea vrem vreți pot poți poate putem puteți trebuie încerc încerci încearcă încercăm încercați
  încerca incerc incerci incearca îmi îți își imi iti isi ne vă va nici doar mai decât decat hai lasă lasa las ar aș as am ai are avem aveți aveti
  au sper speră spera cred crede cer cere doresc dorește doreste caut caută cauta merg mergem mergi vine vin încât incat până pana după dupa când
  cand dacă daca deși desi cum vrut putut`);
const NEXT_SA = L(`nu fie fii fim fiți fiti ma te se ne va il o le mi ti isi imi iti am ai aiba avem aveti faca fac merg mearga vin vina spun
  spuna pot poata stiu stie stea dea ajunga inceapa înceapă mă ți îl îți îmi își aibă facă meargă vină spună poată știu știe ajungă`);

const CLAUSE_START = L(`nu n am ai a au avem aveți ați este e sunt suntem sunteți era erau eram fi va vor voi vom vei o un el ea ei ele eu tu noi acum
  atunci apoi acolo aici mâine azi ieri dacă când că cum să se mă te ne vă îl îi le li îmi îți își în la pe cu de din pentru fără nimeni nimic toți toate mulți
  unii unele cei cele aceasta acesta acestea acela aceea cineva ceva fiecare orice nici niciun nicio mai tot încă deja doar totuși deci`);

const NOUN_END = /(?:a|ul|ii|ele|ile|ei|ului|ilor|ea|ia)$/iu;

const MONTHS = 'ianuarie februarie martie aprilie iunie iulie septembrie octombrie noiembrie decembrie'.split(' ');
const DAYS = 'luni marți miercuri joi vineri sâmbătă duminică'.split(' ');
const LOWER_NAMES = new Set([...MONTHS, ...DAYS]);

export const roRules = [
  rule('RO_CEDILA', 'spelling', (ctx) => {
    for (const w of ctx.words) {
      if (!/[şţŞŢ]/u.test(w.text)) continue;
      const fixed = roPack.normalize(w.text);
      ctx.add({
        offset: w.start,
        length: w.text.length,
        rep: [fixed],
        msg: M('Folosiți ș/ț cu virgulă (nu cu sedilă), conform normei', 'Use comma-below ș/ț (not cedilla), as the standard requires'),
        autofix: true,
      });
    }
  }),

  rule('RO_DIACRITICE', 'spelling', (ctx) => {
    const map = { si: 'și', in: 'în', iti: 'îți', imi: 'îmi' };
    for (let wi = 0; wi < ctx.words.length; wi++) {
      const w = ctx.words[wi];
      const key = w.text.toLowerCase();
      const to = map[key];
      if (!to) continue;
      // majuscule: sigle (IMI, SI, IN) — doar într-un titlu întreg scris cu majuscule se restaurează
      if (w.text.length > 1 && w.text === w.text.toUpperCase()) {
        const around = [ctx.words[wi - 1], ctx.words[wi + 1]].filter((x) => x && x.text.length > 2 && x.text === x.text.toUpperCase());
        if (around.length < 2 && !(around.length && /^[\p{Lu}\s,.:;!?–—-]+$/u.test(ctx.text))) continue;
      }
      // locuțiuni latinești și titluri englezești
      if (key === 'in' && /^(vitro|vivo|situ|extenso|memoriam|flagrante|absentia|articulo|mortis|camera|rem|toto|utero|vino|medias|nuce|fine|principio|sensu|loco|house|time|case|fact|general|particular|person|the|a|an|my|your|this|that|and|or)$/i.test(ctx.words[wi + 1]?.text || '') && /^\s+$/.test(ctx.text.slice(w.end, ctx.words[wi + 1]?.start ?? w.end))) continue;
      // „in” poate fi englezesc într-un citat; verificăm dacă vecinii sunt cuvinte românești
      const prev = wordBefore(ctx, w.start);
      const nextTok = wordAfter(ctx, w.end);
      if (key === 'in' && prev && /^(the|of|and|to|is|a)$/i.test(prev.text)) continue;
      if (key === 'in' && nextTok && /^(the|a|an|my|your|this|that)$/i.test(nextTok.text)) continue;
      ctx.add({
        offset: w.start,
        length: w.text.length,
        rep: [matchCase(w.text, to)],
        msg: M(`Diacritice lipsă: „${to}”`, `Missing diacritics: "${to}"`),
        autofix: true,
      });
    }
  }),

  rule('RO_SA', 'grammar', (ctx) => {
    for (let i = 0; i < ctx.words.length; i++) {
      const w = ctx.words[i];
      const key = w.text.toLowerCase();
      const prev = ctx.words[i - 1];
      const next = ctx.words[i + 1];
      if (key === 'sa') {
        // „Romgaz SA”, „SC Alpha SA”: forma socială, nu conjuncția (doar într-un titlu întreg cu majuscule se restaurează)
        if (w.text === 'SA' && !(prev && next && prev.text.length > 2 && next.text.length > 2 && prev.text === prev.text.toUpperCase() && next.text === next.text.toUpperCase())) continue;
        const afterTxt = ctx.text.slice(w.end, w.end + 2);
        if (/^\s*[,.;:!?]|^\s*$/.test(afterTxt)) continue; // probabil posesiv
        const p = prev && ctx.text.slice(prev.end, w.start).trim() === '' ? prev.text.toLowerCase() : '';
        const n = next && ctx.text.slice(w.end, next.start).trim() === '' ? next.text.toLowerCase() : '';
        const sentenceStart = !prev || /[.!?…]$/.test(textBefore(ctx.text, w.start));
        if (PRE_SA.has(p) || NEXT_SA.has(n) || sentenceStart || (prev && !NOUN_END.test(prev.text))) {
          ctx.add({
            offset: w.start,
            length: w.text.length,
            rep: [matchCase(w.text, 'să')],
            msg: M('Conjuncția „să” se scrie cu ă', 'The conjunction “să” is written with ă'),
            autofix: true,
          });
        }
      } else if (key === 'să' && prev) {
        const after = ctx.text.slice(w.end, w.end + 3);
        if (!/^\s*([,.;:!?)]|$)/.test(after)) continue;
        if (/^(ca|nu|cum|să|ce|cine|pentru|fără|fara|încât|incat)$/i.test(prev.text)) continue;
        if (!NOUN_END.test(prev.text) || !ctx.spell(prev.text)) continue;
        ctx.add({
          offset: w.start,
          length: w.text.length,
          rep: [matchCase(w.text, 'sa')],
          msg: M('Dacă e posesiv („mama sa”), se scrie „sa”, fără diacritică', 'If this is the possessive (“mama sa”), write “sa” without the diacritic'),
        });
      }
    }
  }),

  tableRule('RO_INTR_UN', 'grammar', [
    [
      /\b(d?)intr(?:-|\s+)(un|o|unul|una|unui|unei)\b/giu,
      (m) => matchCase(m[0], `${m[1].toLowerCase()}${m[1] ? 'intr' : 'într'}-${m[2].toLowerCase()}`),
      M('Scriere corectă: „într-un” / „dintr-o” (cu cratimă și diacritice)', 'Correct spelling: “într-un” / “dintr-o” (hyphen + diacritics)'),
    ],
  ]),

  tableRule('RO_SINT', 'spelling', [
    [/\bsîn(t|tem|teți|tești)\b/giu, (m) => matchCase(m[0], `sun${m[1].replace('ți', 'ți')}`), M('Ortografia actuală: „sunt” (nu „sînt”)', 'Current spelling: “sunt” (not “sînt”)'), 'RO_SINT'],
    [/\bvis[- ]?a[- ]?vis\b/giu, 'vizavi', M('În română se scrie „vizavi”', 'In Romanian the standard form is “vizavi”'), 'RO_VIZAVI'],
  ]),

  rule('RO_INTERVAL', 'grammar', (ctx) => {
    scan(ctx, /\b(între|Între) (\d[\d.,]*)\s*[-–—]\s*(\d[\d.,]*)\b/gu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [`${m[1]} ${m[2]} și ${m[3]}`],
      msg: M('După „între” se folosește „și”, nu cratima', 'After “între” use “și”, not a dash'),
    }));
    scan(ctx, /\b(de la|De la) (\d[\d.,]*)\s*[-–—]\s*(\d[\d.,]*)\b/gu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [`${m[1]} ${m[2]} la ${m[3]}`],
      msg: M('După „de la” se folosește „la”, nu cratima', 'After “de la” use “la”, not a dash'),
    }));
  }),

  rule('RO_VIRGULA_DAR', 'punctuation', (ctx) => {
    scan(ctx, /(?<!\p{L})(\p{L}{1,64})( {1,8})(dar|însă|insa)(?= {1,8}(\p{L}+))/gu, (m) => {
      if (/^(ba|și|si|nu|ci|iar|dar|însă|insa|deci|ca)$/iu.test(m[1])) return null;
      // „dar” substantiv („un dar frumos”, „ce dar”, „cu dar de la…”): după determinanți și prepoziții nu se pune virgulă
      if (m[3] === 'dar' && /^(un|o|unui|unei|vreun|vreo|niciun|nicio|acest|această|acel|acea|același|aceeași|al|ale|ai|a|ce|ca|cu|de|din|la|în|pe|prin|pentru|spre|sub|peste|fără|mare|mic|mic[ăa]|alt|altul|frumos|bun|nepreț\p{L}*|divin|ceresc|ultim|singur|singurul|unic|prețios|scump|ca)$/iu.test(m[1])) return null;
      // „însă” poate sta și în interiorul propoziției („au cerut însă clarificări”): virgula e obligatorie doar
      // când urmează un început de propoziție nouă (pronume, negație, auxiliar, adverb, prepoziție).
      if (/^însă|insa$/iu.test(m[3]) && !CLAUSE_START.has(m[4].toLowerCase())) return null;
      return {
        offset: m.index,
        length: m[0].length,
        rep: [`${m[1]}, ${m[3]}`],
        msg: M(`Se pune virgulă înainte de „${m[3]}”`, `A comma is needed before “${m[3]}”`),
      };
    });
  }),

  rule('RO_UNUL_DIN', 'grammar', (ctx) => {
    const plural = /(?:ii|ilor|ele|ile|uri|ți|ști|ni|ci|gi|ori|vi|ri|si|zi|li|mi|pi|ti|di|bi|fi|ei|ăi|âi)$/iu;
    const pron = /^(ei|ele|noi|voi|cei|cele|aceștia|acestea|ceilalți|ceilalte)$/iu;
    scan(ctx, /\b(unul|una|unii|unele|fiecare|oricare|niciunul|niciuna) din (\p{L}+)/giu, (m) => {
      if (!plural.test(m[2]) && !pron.test(m[2])) return null;
      if (/^\p{Lu}/u.test(m[2]) && !pron.test(m[2])) return null; // nume proprii (Capri, Tbilisi)
      const start = m.index + m[1].length + 1;
      return {
        offset: start,
        length: 3,
        rep: ['dintre'],
        msg: M('Înaintea unui plural se preferă „dintre”', 'Before a plural the standard prefers “dintre”'),
      };
    });
  }),

  rule('RO_LUNI_ZILE', 'grammar', (ctx) => {
    for (const w of ctx.words) {
      const lower = w.text.toLowerCase();
      if (!LOWER_NAMES.has(lower) || w.text === lower || w.text === w.text.toUpperCase()) continue;
      const before = textBefore(ctx.text, w.start);
      if (!before || /[.!?:„“"»—–\-(\[]$/u.test(before)) continue;
      // nume de străzi, instituții, sărbători („Piața 1 Decembrie 1918”, „Ziua de 1 Decembrie”): zi + lună cu majusculă
      if (/(?:^|[\s(„"])(?:\p{Lu}\p{Ll}+|[Pp]iața|[Zz]iua|[Ss]trada|[Bb]ulevardul|[Ss]ala|[Ll]iceul|[Pp]arcul|[Pp]odul)(?:\s+de)?\s+\d+\.?º?$/u.test(before)) continue;
      // listă de nume („Luni Marți Miercuri”, antet de calendar) și nume continuat cu majusculă („Marți Seara”)
      const pw = wordBefore(ctx, w.start);
      if (pw && LOWER_NAMES.has(pw.text.toLowerCase()) && pw.text !== pw.text.toLowerCase()) continue;
      if (/^[ \u00a0]\p{Lu}\p{Ll}/u.test(ctx.text.slice(w.end, w.end + 3)) && /^(?:luni|marți|miercuri|joi|vineri|sâmbătă|duminică)$/u.test(lower)) continue;
      ctx.add({
        offset: w.start,
        length: w.text.length,
        rep: [lower],
        msg: M('Lunile și zilele săptămânii se scriu cu literă mică', 'Months and weekdays are written in lowercase'),
        autofix: true,
      });
    }
  }),

  tableRule('RO_PLEONASM', 'style', [
    [/\b(urc\p{L}{0,6}) sus\b/giu, '$1', M('Pleonasm: „a urca” include direcția „sus”', 'Pleonasm: “a urca” already means going up')],
    [/\b(cobor\p{L}{0,6}) jos\b/giu, '$1', M('Pleonasm: „a coborî” include „jos”', 'Pleonasm: “a coborî” already means going down')],
    [/\b(intr\p{L}{0,6}) înăuntru\b/giu, '$1', M('Pleonasm: „a intra” include „înăuntru”', 'Pleonasm: “a intra” already means going in')],
    [/\b(ie[sș]\p{L}{0,6}) afară\b/giu, '$1', M('Pleonasm: „a ieși” include „afară”', 'Pleonasm: “a ieși” already means going out')],
    [/\b(repe[tț]\p{L}{0,6}) (?:din nou|iarăși|iarasi)\b/giu, '$1', M('Pleonasm: „a repeta” include „din nou”', 'Pleonasm: “a repeta” already means doing again')],
    [/\b(în?toarc\p{L}{0,6}|în?tors\p{L}{0,4}|întorc\p{L}{0,6}) înapoi\b/giu, '$1', M('Pleonasm: „a (se) întoarce” include „înapoi”', 'Pleonasm: “a întoarce” already implies back')],
  ]),
];

// ---------- reguli suplimentare (precizie ridicată, redactate original) ----------
roRules.push(
  tableRule('RO_CLITIC_LIPSA', 'grammar', [
    [/\b(mia|ția|tia) (spus|dat|zis|cerut|luat|trimis|fost|plăcut|rămas|răspuns)\b/gu, (m) => `${m[1] === 'mia' ? 'mi' : 'ți'}-a ${m[2]}`, M('Lipsește cratima: „mi-a” / „ți-a”', 'Missing hyphen: “mi-a” / “ți-a”')],
    [/\bsa (dus|întâmplat|făcut|terminat|mutat|speriat|născut|întors|schimbat|oprit|încheiat|apropiat)\b/gu, (m) => `s-a ${m[1]}`, M('Forma corectă: „s-a” (cu cratimă)', 'Correct form: “s-a” (with hyphen)')],
    [/\bs a (dus|întâmplat|făcut|terminat|mutat|speriat|născut|întors|schimbat|oprit|încheiat|apropiat)\b/gu, (m) => `s-a ${m[1]}`, M('Forma corectă: „s-a” (cu cratimă)', 'Correct form: “s-a” (with hyphen)')],
  ]),

  tableRule('RO_IAR_I_AR', 'grammar', [
    [/\biar (plăcea|putea|ajuta|conveni|trebui|folosi|spune)\b/gu, (m) => `i-ar ${m[1]}`, M('Condiționalul se scrie „i-ar”', 'The conditional is written “i-ar”')],
  ]),

  tableRule('RO_IA_EA', 'grammar', [
    [/\b(ia|Ia) (este|era|a fost|are|va fi)\b/gu, (m) => `${m[1] === 'Ia' ? 'Ea' : 'ea'} ${m[2]}`, M('Pronumele personal este „ea”', 'The personal pronoun is “ea”')],
    [/\bsă ea (un|o|ceva|banii|cartea|loc|în|pe|de)\b/gu, (m) => `să ia ${m[1]}`, M('Verbul „a lua” la conjunctiv: „să ia”', 'Verb “a lua” in the subjunctive: “să ia”')],
  ]),

  tableRule('RO_A_AI_AM', 'grammar', [
    [/\b(tu) a (\p{L}+(?:at|it|ut|ât|ît))\b/giu, (m) => `${m[1]} ai ${m[2]}`, M('Acord: „tu ai”', 'Agreement: “tu ai”')],
    [/\b(el|ea) ai (\p{L}+(?:at|it|ut|ât|ît))\b/giu, (m) => `${m[1]} a ${m[2]}`, M('Acord: „el/ea a”', 'Agreement: “el/ea a”')],
    [/\b(eu) a (\p{L}+(?:at|it|ut|ât|ît))\b/giu, (m) => `${m[1]} am ${m[2]}`, M('Acord: „eu am”', 'Agreement: “eu am”')],
  ]),

  tableRule('RO_ORTO_COMPUSE', 'spelling', [
    [/\bdeaceea\b/giu, (m) => (m[0][0] === 'D' ? 'De aceea' : 'de aceea'), M('Se scrie separat: „de aceea”', 'Written separately: “de aceea”')],
    [/\bdeasemenea\b/giu, (m) => (m[0][0] === 'D' ? 'De asemenea' : 'de asemenea'), M('Se scrie separat: „de asemenea”', 'Written separately: “de asemenea”')],
    [/\bdealtfel\b/giu, (m) => (m[0][0] === 'D' ? 'De altfel' : 'de altfel'), M('Se scrie separat: „de altfel”', 'Written separately: “de altfel”')],
    [/\b(aproximativ (?:cca\.?|circa)|(?:cca\.?|circa) aproximativ)\b/giu, 'aproximativ', M('Pleonasm: folosiți un singur termen', 'Pleonasm: use only one term')],
  ]),

  rule('RO_NICIUN', 'grammar', (ctx) => {
    scan(ctx, /\bnici (un|o) (\p{L}+)/giu, (m) => {
      if (/^(unul|una)/iu.test(m[2])) return null;
      // „nici un X, nici doi” / „nici un om, nici o pasăre”: corelativ în aceeași propoziție, înainte sau după
      const before = ctx.text.slice(Math.max(0, m.index - 80), m.index);
      const sentBefore = before.slice(Math.max(before.lastIndexOf('.'), before.lastIndexOf('!'), before.lastIndexOf('?')) + 1);
      const afterRaw = ctx.text.slice(m.index + m[0].length, m.index + m[0].length + 80);
      const cut = afterRaw.search(/[.!?]/);
      const sentAfter = cut < 0 ? afterRaw : afterRaw.slice(0, cut);
      if (/\bnici\b/iu.test(sentBefore) || /\bnici\b/iu.test(sentAfter)) return null;
      return {
        offset: m.index,
        length: 4 + 1 + m[1].length,
        rep: [matchCase(m[0].slice(0, 4), m[1].toLowerCase() === 'un' ? 'niciun' : 'nicio')],
        msg: M('Nehotărâtul negativ se scrie legat: „niciun/nicio”', 'The negative determiner is one word: “niciun/nicio”'),
      };
    });
  }),

  rule('RO_VIRGULA_CI', 'punctuation', (ctx) => {
    scan(ctx, /\b(nu|Nu) (\p{L}+(?: \p{L}+){0,3}) ci(?= \p{L})/gu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [`${m[1]} ${m[2]}, ci`],
      msg: M('Se pune virgulă înainte de „ci”', 'A comma is needed before “ci”'),
    }));
  }),

  rule('RO_VOCATIV_SALUT', 'punctuation', (ctx) => {
    scan(ctx, /\b(Bună dimineața|Bună ziua|Bună seara|Salut|Noapte bună) (\p{Lu}\p{Ll}+)(?=[,.!?]|$)/gu, (m) => ({
      offset: m.index,
      length: m[0].length,
      rep: [`${m[1]}, ${m[2]}`],
      msg: M('Vocativul se desparte prin virgulă', 'Separate the vocative with a comma'),
    }));
  })
);
