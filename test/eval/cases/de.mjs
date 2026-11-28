// ETIKETTIERTER Bewertungssatz für Deutsch — vom Autor der Regeln geschrieben (NICHT unabhängig).
// bad:  [Text, at, korrigiert, nth?]  — `at` = fehlerhafte Stelle, `korrigiert` = berichtigter Satz.
export default {
  lang: 'de',
  rules: {
    DE_DASS_ALT: {
      bad: [
        ['Ich weiß, daß er kommt.', 'daß', 'Ich weiß, dass er kommt.'],
        ['Er sagte, daß es regnet.', 'daß', 'Er sagte, dass es regnet.'],
        ['Daß du da bist, freut mich.', 'Daß', 'Dass du da bist, freut mich.'],
      ],
      good: ['Ich weiß, dass er kommt.', 'Das Haus, das dort steht, ist alt.', 'Dass du da bist, freut mich.'],
    },
    DE_SS: {
      bad: [
        ['Er muß gehen.', 'muß', 'Er muss gehen.'],
        ['Der Fluß ist tief.', 'Fluß', 'Der Fluss ist tief.'],
        ['Ein bißchen Geduld, bitte.', 'bißchen', 'Ein bisschen Geduld, bitte.'],
        ['Das war ein Mißverständnis.', 'Mißverständnis', 'Das war ein Missverständnis.'],
        ['Zum Abschluß gab es Kuchen.', 'Abschluß', 'Zum Abschluss gab es Kuchen.'],
      ],
      good: ['Die Straße ist groß und der Fuß tut weh.', 'Das macht Spaß, und das Maß ist voll.', 'Wir lassen ihn gehen, er muss es wissen.', 'Im dritten Geschoß wohnt niemand.', 'Mit freundlichem Gruß und heißem Dank.'],
    },
    DE_GRAMMATIK: {
      bad: [
        ['Ich glaube, das er kommt.', 'Ich glaube, das er', 'Ich glaube, dass er kommt.'],
        ['Ich hoffe, das du bald kommst.', 'Ich hoffe, das du', 'Ich hoffe, dass du bald kommst.'],
        ['Er sagt, das wir warten sollen.', 'Er sagt, das wir', 'Er sagt, dass wir warten sollen.'],
      ],
      good: ['Das Buch, das ich lese, ist gut.', 'Ich glaube, dass er kommt.', 'Ich finde, das ist eine gute Idee.'],
    },
    DE_ANREDE: {
      bad: [
        ['Können sie mir helfen?', 'sie', 'Können Sie mir helfen?'],
        ['Haben sie einen Moment Zeit?', 'sie', 'Haben Sie einen Moment Zeit?'],
        ['Möchten sie etwas trinken?', 'sie', 'Möchten Sie etwas trinken?'],
      ],
      good: ['Können Sie mir helfen?', 'Die Kinder können sie nicht sehen.', 'Wir haben sie gestern getroffen.'],
    },
    DE_KOMMA_NEBENSATZ: {
      bad: [
        ['Ich weiß dass er kommt.', ' dass', 'Ich weiß, dass er kommt.'],
        ['Wir bleiben daheim weil es regnet.', ' weil', 'Wir bleiben daheim, weil es regnet.'],
        ['Er kam obwohl er krank war.', ' obwohl', 'Er kam, obwohl er krank war.'],
        ['Es regnete stark sodass wir blieben.', ' sodass', 'Es regnete stark, sodass wir blieben.'],
      ],
      good: [
        'Ich weiß, dass er kommt.',
        'Er ging, ohne dass es jemand merkte.',
        'Sie sagte, dass er müde sei und dass er schlafen wolle.',
        'Dass er kommt, ist sicher.',
        'Er ist gegangen, vor allem weil es spät war.',
        'Es war kalt, so dass wir froren.',
        'Weil es regnet, bleiben wir daheim.',
      ],
    },
    DE_GETRENNT_ZUSAMMEN: {
      bad: [
        ['Das ist garnicht wahr.', 'garnicht', 'Das ist gar nicht wahr.'],
        ['Wieviel kostet das?', 'Wieviel', 'Wie viel kostet das?'],
        ['Vorallem im Winter ist es kalt.', 'Vorallem', 'Vor allem im Winter ist es kalt.'],
        ['Das ist zuviel für mich.', 'zuviel', 'Das ist zu viel für mich.'],
        ['Hat irgend jemand angerufen?', 'irgend jemand', 'Hat irgendjemand angerufen?'],
      ],
      good: ['Das ist gar nicht wahr.', 'Wie viel kostet das?', 'Der wievielte Besuch ist das?', 'Vor allem im Winter ist es kalt.', 'Hat irgendjemand angerufen?'],
    },
    DE_SCHREIBUNG: {
      bad: [
        ['Das ist der Standart hier.', 'Standart', 'Das ist der Standard hier.'],
        ['Er kommt warscheinlich morgen.', 'warscheinlich', 'Er kommt wahrscheinlich morgen.'],
        ['Das ist die einzigste Lösung.', 'einzigste', 'Das ist die einzige Lösung.'],
        ['Sie hat ihm wiedersprochen.', 'wiedersprochen', 'Sie hat ihm widersprochen.'],
        ['Meine Hobbies sind vielfältig.', 'Hobbies', 'Meine Hobbys sind vielfältig.'],
        ['Er war totmüde.', 'totmüde', 'Er war todmüde.'],
      ],
      good: ['Das ist der Standard hier.', 'Die Standarte wehte im Wind.', 'Wir sehen uns bald wieder.', 'Er hat die Frage wiederholt.', 'Das ist die einzige Lösung.', 'Der Widerstand war groß.'],
    },
    DE_SEID_SEIT: {
      bad: [
        ['Ich wohne seid zwei Jahren hier.', 'seid zwei Jahren', 'Ich wohne seit zwei Jahren hier.'],
        ['Seid gestern regnet es.', 'Seid gestern', 'Seit gestern regnet es.'],
        ['Er ist seid langem krank.', 'seid langem', 'Er ist seit langem krank.'],
      ],
      good: ['Ihr seid meine Freunde.', 'Seid ihr schon fertig?', 'Seid einer Meinung!', 'Ich wohne seit zwei Jahren hier.'],
    },
    DE_ALS_WIE: {
      bad: [
        ['Er ist größer wie ich.', 'größer wie', 'Er ist größer als ich.'],
        ['Sie läuft schneller wie ihr Bruder.', 'schneller wie', 'Sie läuft schneller als ihr Bruder.'],
        ['Das Auto ist teurer wie das alte.', 'teurer wie', 'Das Auto ist teurer als das alte.'],
      ],
      good: ['Er ist größer als ich.', 'Er ist so groß wie ich.', 'Mach es besser wie folgt.', 'Ein kleiner wie ein großer Hund braucht Auslauf.'],
    },
    DE_MONATE_TAGE: {
      bad: [
        ['Wir treffen uns am montag.', 'montag', 'Wir treffen uns am Montag.'],
        ['Im januar ist es kalt.', 'januar', 'Im Januar ist es kalt.'],
        ['Am 3. oktober ist Feiertag.', 'oktober', 'Am 3. Oktober ist Feiertag.'],
      ],
      good: ['Wir treffen uns am Montag.', 'Montags gehe ich schwimmen.', 'Wir sehen uns dienstags und donnerstags.', 'Im Mai blüht alles.'],
    },
    DE_TAGESZEIT: {
      bad: [
        ['Ich komme heute abend.', 'heute abend', 'Ich komme heute Abend.'],
        ['Wir sahen uns gestern nacht.', 'gestern nacht', 'Wir sahen uns gestern Nacht.'],
        ['Guten morgen, Herr Meier!', 'Guten morgen', 'Guten Morgen, Herr Meier!'],
      ],
      good: ['Ich komme heute Abend.', 'Ich komme morgen früh.', 'Guten Morgen, Herr Meier!', 'Abends lese ich gern.'],
    },
    DE_GROSS_FEST: {
      bad: [
        ['Vielen Dank im voraus.', 'im voraus', 'Vielen Dank im Voraus.'],
        ['Ich bin zu hause.', 'zu hause', 'Ich bin zu Hause.'],
        ['In bezug auf Ihre Frage antworte ich gern.', 'In bezug auf', 'In Bezug auf Ihre Frage antworte ich gern.'],
        ['Das sehe ich zum ersten mal.', 'zum ersten mal', 'Das sehe ich zum ersten Mal.'],
        ['Das gilt im allgemeinen.', 'im allgemeinen', 'Das gilt im Allgemeinen.'],
      ],
      good: ['Vielen Dank im Voraus.', 'Im allgemeinen Sprachgebrauch ist das üblich.', 'Ich bin zu Hause.', 'Komm mal her!', 'Im folgenden Kapitel geht es weiter.'],
    },
    DE_APOSTROPH: {
      bad: [
        ["Die Auto's stehen draußen.", "Auto's", 'Die Autos stehen draußen.'],
        ['Ich brauche neue Info’s.', 'Info’s', 'Ich brauche neue Infos.'],
        ["Das ist für's Erste genug.", "für's", 'Das ist fürs Erste genug.'],
        ["Wir gehen in's Kino.", "in's", 'Wir gehen ins Kino.'],
      ],
      good: ['Die Autos stehen draußen.', "Wie geht's dir?", 'Das ist fürs Erste genug.', "So ist's recht."],
    },
    DE_BIS_STRICH: {
      bad: [
        ['Geöffnet 9-17 Uhr.', '9-17', 'Geöffnet 9–17 Uhr.'],
        ['Siehe S. 10-12 im Buch.', '10-12', 'Siehe S. 10–12 im Buch.'],
        ['Der Krieg dauerte 1914-1918.', '1914-1918', 'Der Krieg dauerte 1914–1918.'],
      ],
      good: ['Geöffnet 9–17 Uhr.', 'Das Datum ist 2024-10-12.', 'Ruf an unter 030 1234-5678.', 'Das Spiel endete 3-2.'],
    },
    DE_PLEONASMUS: {
      bad: [
        ['Er ist bereits schon da.', 'bereits schon', 'Er ist bereits da.'],
        ['Bitte die PIN-Nummer eingeben.', 'PIN-Nummer', 'Bitte die PIN eingeben.'],
        ['Das HIV-Virus wurde entdeckt.', 'HIV-Virus', 'Das HI-Virus wurde entdeckt.'],
      ],
      good: ['Er ist bereits da.', 'Bitte die PIN eingeben.', 'Die Telefonnummer ist neu.', 'Er ist schon da.'],
    },
  },
};
