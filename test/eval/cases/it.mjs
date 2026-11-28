// Insieme di valutazione ETICHETTATO per l'italiano — scritto dall'autore delle regole (NON indipendente).
// bad:  [testo, at, corretto, nth?]  — `at` = frammento errato, `corretto` = frase corretta.
export default {
  lang: 'it',
  rules: {
    IT_ACCENTO_CHE: {
      bad: [
        ['Resto perchè piove.', 'perchè', 'Resto perché piove.'],
        ['Non ho nè tempo né voglia.', 'nè', 'Non ho né tempo né voglia.'],
        ['Ha ventitrè anni.', 'ventitrè', 'Ha ventitré anni.'],
        ['Aspetto finchè torna.', 'finchè', 'Aspetto finché torna.'],
      ],
      good: ['Resto perché piove.', 'Non ho né tempo né voglia.', 'Bevo un tè caldo.', 'Cioè, è così.'],
    },
    IT_ELISIONE: {
      bad: [
        ['Ho un amica.', 'un amica', 'Ho un’amica.'],
        ['Aspetto da un ora.', 'un ora', 'Aspetto da un’ora.'],
        ['È un idea geniale.', 'un idea', 'È un’idea geniale.'],
      ],
      good: ['Ho un’amica.', "Aspetto da un'ora.", 'Ho un amico.', 'È un altro giorno.'],
    },
    IT_ELISIONE_M: {
      bad: [
        ["Ho un'amico fidato.", "un'amico", 'Ho un amico fidato.'],
        ["Vorrei un'altro caffè.", "un'altro", 'Vorrei un altro caffè.'],
        ["Non c'era nessun'altro.", "nessun'altro", "Non c'era nessun altro."],
        ["Buon'anno a tutti!", "Buon'anno", 'Buon anno a tutti!'],
      ],
      good: ['Ho un amico fidato.', "Vorrei un'altra pizza.", "Non c'era nessun altro.", "È un'ottima idea."],
    },
    IT_QUAL_E: {
      bad: [
        ["Qual'è il problema?", "Qual'è", 'Qual è il problema?'],
        ["Non so qual'era il motivo.", "qual'era", 'Non so qual era il motivo.'],
        ['Dimmi qual’è la tua.', 'qual’è', 'Dimmi qual è la tua.'],
      ],
      good: ['Qual è il problema?', 'Quale era il motivo?', 'Qual buon vento!'],
    },
    IT_PO: {
      bad: [
        ['Aspetta un pò.', 'pò', "Aspetta un po'."],
        ['Vorrei un po di pane.', 'un po', "Vorrei un po' di pane."],
        ['È un pò tardi.', 'pò', "È un po' tardi."],
      ],
      good: ["Aspetta un po'.", 'Il Po è un fiume lungo.', 'Vorrei un po’ di pane.'],
    },
    IT_ACCENTO_SUPERFLUO: {
      bad: [
        ['Vieni quì subito.', 'quì', 'Vieni qui subito.'],
        ['Come stà tua madre?', 'stà', 'Come sta tua madre?'],
        ['Non lo sò.', 'sò', 'Non lo so.'],
        ['Lui fà il medico.', 'fà', 'Lui fa il medico.'],
      ],
      good: ['Vieni qui subito.', 'Lui dà una mano.', 'Sì, lo so.', 'Vado là e resto lì.'],
    },
    IT_ACCENTO_MANCANTE: {
      bad: [
        ['Voglio piu tempo.', 'piu', 'Voglio più tempo.'],
        ['Non puo venire.', 'puo', 'Non può venire.'],
        ['Vivo in una grande citta.', 'citta', 'Vivo in una grande città.'],
        ['Resto perche piove.', 'perche', 'Resto perché piove.'],
      ],
      good: ['Voglio più tempo.', 'Le giacche sono nuove.', 'La ditta necessita di aiuto.', 'Il pero è in fiore.'],
    },
    IT_APOSTROFO_ACCENTO: {
      bad: [
        ["E' vero.", "E'", 'È vero.'],
        ["Non puo' venire.", "puo'", 'Non può venire.'],
        ["Resto perche' piove.", "perche'", 'Resto perché piove.'],
        ["Domani sara' tardi.", "sara'", 'Domani sarà tardi.'],
      ],
      good: ['È vero.', "Aspetta un po'.", "Di' la verità.", "Va' via!"],
    },
    IT_ARTICOLO: {
      bad: [
        ['Il studente legge.', 'Il', 'Lo studente legge.'],
        ['Ho visto un zaino rosso.', 'un', 'Ho visto uno zaino rosso.'],
        ['I studenti sono arrivati.', 'I', 'Gli studenti sono arrivati.'],
        ['Aspetto il amico di Luca.', 'il amico', 'Aspetto l’amico di Luca.'],
        ['Parlo dei studenti.', 'dei', 'Parlo degli studenti.'],
      ],
      good: ['Lo studente legge.', 'Il sole splende.', 'Ho visto uno zaino rosso.', 'Il signore è uscito.', 'Gli studenti sono arrivati.', 'I suoi amici sono qui.', 'Mi dai spazio?'],
    },
    IT_APOSTROFO_SPAZIO: {
      bad: [
        ["Ho visto l' amico.", "l' ", "Ho visto l'amico."],
        ["È un' idea.", "un' ", "È un'idea."],
        ["Vado all' università.", "all' ", "Vado all'università."],
      ],
      good: ["Ho visto l'amico.", "Aspetta un po' di tempo.", "Di' a Marco di venire."],
    },
    IT_MESI_GIORNI: {
      bad: [
        ['Ci vediamo a Gennaio.', 'Gennaio', 'Ci vediamo a gennaio.'],
        ['Parto il 3 Marzo.', 'Marzo', 'Parto il 3 marzo.'],
        ['Vengo il Lunedì.', 'Lunedì', 'Vengo il lunedì.'],
      ],
      good: ['Ci vediamo a gennaio.', 'Lunedì parto.', 'Abito in via XX Settembre.', 'Il 25 Aprile è festa.', 'Il Venerdì Santo è vicino.'],
    },
    IT_H_AVERE: {
      bad: [
        ['Lui a detto di no.', 'Lui a detto', 'Lui ha detto di no.'],
        ['Loro anno mangiato tutto.', 'Loro anno mangiato', 'Loro hanno mangiato tutto.'],
        ['Io o fatto i compiti.', 'Io o fatto', 'Io ho fatto i compiti.'],
        ["L'hanno scorso sono stato a Roma.", "L'hanno scorso", "L'anno scorso sono stato a Roma."],
        ['Arrivo fino ha casa.', 'fino ha', 'Arrivo fino a casa.'],
      ],
      good: ['Lui ha detto di no.', 'Vado a casa o resto qui.', "L'hanno visto ieri.", 'Un anno fa ero a Roma.', 'Il vicino ha detto di sì.'],
    },
    IT_CE_NE: {
      bad: [
        ["Non c'è ne sono più.", "c'è ne", 'Non ce ne sono più.'],
        ["C'è l'ho fatta!", "C'è l'ho", "Ce l'ho fatta!"],
        ["Non c'è la faccio.", "c'è la faccio", 'Non ce la faccio.'],
      ],
      good: ['Non ce ne sono più.', "C'è la possibilità di venire.", "Ce l'ho fatta!"],
    },
    IT_ORTOGRAFIA: {
      bad: [
        ['Pultroppo non posso.', 'Pultroppo', 'Purtroppo non posso.'],
        ['Sono daccordo con te.', 'daccordo', 'Sono d’accordo con te.'],
        ['È una eccezzione.', 'eccezzione', 'È una eccezione.'],
        ['Amo sopratutto il mare.', 'sopratutto', 'Amo soprattutto il mare.'],
        ["L'areoporto è lontano.", 'areoporto', "L'aeroporto è lontano."],
      ],
      good: ['Purtroppo non posso.', 'Sono d’accordo con te.', 'È una eccezione.', 'La conoscenza e la coscienza.'],
    },
    IT_PLEONASMO: {
      bad: [
        ['Questo è più migliore.', 'più migliore', 'Questo è migliore.'],
        ['A me mi piace il gelato.', 'A me mi', 'A me piace il gelato.'],
        ['Volevo venire, ma però pioveva.', 'ma però', 'Volevo venire, ma pioveva.'],
      ],
      good: ['Questo è migliore.', 'A me piace il gelato.', 'È molto meglio così.'],
    },
  },
};
