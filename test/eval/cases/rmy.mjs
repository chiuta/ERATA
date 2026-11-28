// Set de evaluare ETICHETAT pentru rromani (vlax, alfabetul comun de la Varșovia 1990) — scris de autorul regulilor (NU este independent).
// bad:  [text, at, corectat, nth?]  — `at` = fragmentul greșit, `corectat` = propoziția după aplicarea primei sugestii.
export const CORRECT_TEXT =
  'Miro anav si Marko thaj me sem jekh rrom. Me beśav anθ-o foro, paśal miri familia. ' +
  'Miro dad kerel buti anθ-i fabrika, thaj miri daj si khere e ćhavorrença. ' +
  'Sako dives, e ćhave ʒan k-i śkola thaj siklǒn te ginaven thaj te xramosaren. ' +
  'I rromani ćhib si but śukar thaj purani. Amare phure phenenas amenqe but paramića kana samas tikne. ' +
  'Me kamav te drabarav lila rromanes. Miri phen ʒanel te gilabel but miśto, thaj laqo rrom baśavel e lavutaça. ' +
  'Kana avel o milaj, ʒas savorre k-o gav, kaj beśel amaro papo. Vov si phuro, numaj si les baro ilo. ' +
  'Tu san miro amal thaj me kamav te vakǎrav tuça. Na bistar: i ćhib si o barvalipen e manuśenqo. ' +
  'Aven baxtale thaj saste! Naisarav tuqe anθar sa so kerdǎn manqe.';

export default {
  lang: 'rmy',
  rules: {
    RMY_ALFABET_AMESTECAT: {
      bad: [
        ['O ćhavo si śukar thaj i ćhej si but šukar.', 'šukar', 'O ćhavo si śukar thaj i ćhej si but śukar.'],
        ['Me beśav khere thaj miro ćhavo džal k-i śkola.', 'džal', 'Me beśav khere thaj miro ćhavo ʒal k-i śkola.'],
        ['O čhavo thaj o šukar grast si paśa o kher e manušesko.', 'paśa', 'O čhavo thaj o šukar grast si paša o kher e manušesko.'],
        ['Miri ćhib si śukar, numaj čačes si phari.', 'čačes', 'Miri ćhib si śukar, numaj ćaćes si phari.'],
      ],
      good: [
        'O ćhavo si śukar thaj i ćhej si but śukar.',
        'O čhavo si šukar thaj i čhej si but šukar.',
        'O ćhavo śunel so phenel o Šaban.',
        'Me kamav te piav paj.',
      ],
    },
    RMY_RR_AMESTECAT: {
      bad: [
        ['O rrom thaj i rromni vakǎren rromanes, numaj o rom ći śunel.', 'rom ći', 'O rrom thaj i rromni vakǎren rromanes, numaj o rrom ći śunel.'],
        ['E Rroma si jekh rromano them, thaj i romani ćhib si purani.', 'romani', 'E Rroma si jekh rromano them, thaj i rromani ćhib si purani.', 0],
        ['O rom thaj i romni beśen khere, thaj o rrom avel tehara.', 'rrom', 'O rom thaj i romni beśen khere, thaj o rom avel tehara.'],
      ],
      good: [
        'O rrom thaj i rromni vakǎren rromanes.',
        'O rom thaj i romni vakeren romanes.',
        'O rrom gelo k-i Roma thaj dikhlǎ o foro.',
        'O roman e Mariaqo si lungo, phenel o rrom.',
      ],
    },
    RMY_POSTPOZITII: {
      bad: [
        ['Me dem lesqe o lil thaj phendem tuke so te kerel.', 'tuke', 'Me dem lesqe o lil thaj phendem tuqe so te kerel.'],
        ['Voj avili mança thaj beśli lende trin dives.', 'lende', 'Voj avili mança thaj beśli lenθe trin dives.'],
        ['O dad phendǎs amenqe te ʒas lesa.', 'lesa', 'O dad phendǎs amenqe te ʒas leça.'],
      ],
      good: [
        'Me dem lesqe o lil thaj phendem tuqe so te kerel.',
        'Me dem leske o lil thaj phendem tuke so te kerel.',
        'Voj avili mança thaj beśli lenθe trin dives.',
      ],
    },
    RMY_COPULA: {
      bad: [
        ['Tu sim miro amal.', 'sim', 'Tu san miro amal.'],
        ['Me san khere adives.', 'san', 'Me sem khere adives.'],
        ['Amen san but baxtale.', 'san', 'Amen sam but baxtale.'],
        ['Vov sem phuro.', 'sem', 'Vov si phuro.'],
      ],
      good: [
        'Tu san miro amal.',
        'Me sem khere adives.',
        'Tu thaj me sam amala.',
        'Me thaj tu sam phrala.',
        'Amen sam but baxtale.',
      ],
    },
    RMY_ARTICOL_FEM: {
      bad: [
        ['O rromni kerel xabe.', 'O', 'E rromni kerel xabe.'],
        ['Me dikhlem o ćhej p-o drom.', 'o ćhej', 'Me dikhlem e ćhej p-o drom.'],
        ['Tehara avel o daj khere.', 'o daj', 'Tehara avel e daj khere.'],
        ['O phen e Markosqi beśel dur.', 'O', 'E phen e Markosqi beśel dur.'],
      ],
      good: [
        'I rromni kerel xabe.',
        'E ćhej gili k-o gav.',
        'O dad thaj i daj si khere.',
        'O rromnǎqo dad si phuro.',
      ],
    },
  },
};
