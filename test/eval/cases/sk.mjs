// OZNAČENÁ hodnotiaca sada pre slovenské pravidlá — napísal ju autor pravidiel (NIE JE nezávislá).
// bad:  [text, at, opravené, nth?]  — `at` = chybný úsek (n-tý výskyt), `opravené` = opravená veta.
export default {
  lang: 'sk',
  nth1: true, // al patrulea element al cazurilor «greșite» numără aparițiile de la 1 (convenția testelor rules-sk.test.mjs)
  rules: {
    SK_PRAVOPIS: {
      bad: [
        ['To nieje pravda.', 'nieje', 'To nie je pravda.'],
        ['Ja niesom unavený.', 'niesom', 'Ja nie som unavený.'],
        ['Zostali sme doma kôli dažďu.', 'kôli', 'Zostali sme doma kvôli dažďu.'],
        ['Používame štandartný postup.', 'štandartný', 'Používame štandardný postup.'],
        ['Prišiel s dvomi kuframi.', 'dvomi', 'Prišiel s dvoma kuframi.'],
        ['Všetko je vporiadku, neboj sa.', 'vporiadku', 'Všetko je v poriadku, neboj sa.'],
      ],
      good: [
        'To nie je pravda.',
        'Ja nie som unavený.',
        'Zostali sme doma kvôli dažďu.',
        'Nieste tie tašky opatrne!',
        'Prišiel s dvoma kuframi a všetko je v poriadku.',
      ],
    },
    SK_BY_SOM: {
      bad: [
        ['Radi bysme vás pozvali na večeru.', 'bysme', 'Radi by sme vás pozvali na večeru.'],
        ['Chcel by som, abyste prišli načas.', 'abyste', 'Chcel by som, aby ste prišli načas.'],
        ['Ja bysom to urobil inak.', 'bysom', 'Ja by som to urobil inak.'],
        ['Kebysme mali čas, prišli by sme.', 'Kebysme', 'Keby sme mali čas, prišli by sme.'],
      ],
      good: [
        'Radi by sme vás pozvali na večeru.',
        'Chcel by som, aby ste prišli načas.',
        'Keby sme mali čas, prišli by sme.',
        'Ja by som to urobil inak.',
      ],
    },
    SK_S_Z: {
      bad: [
        ['Pôjdeš zo mnou do kina?', 'zo mnou', 'Pôjdeš so mnou do kina?'],
        ['Chcel by som z tebou hovoriť.', 'z tebou', 'Chcel by som s tebou hovoriť.'],
        ['S toho nič nebude.', 'S toho', 'Z toho nič nebude.'],
        ['Jeden s nich odišiel skôr.', 's nich', 'Jeden z nich odišiel skôr.'],
        ['Vezmi si zo sebou dáždnik.', 'zo sebou', 'Vezmi si so sebou dáždnik.'],
      ],
      good: [
        'Pôjdeš so mnou do kina?',
        'Chcel by som s tebou hovoriť.',
        'Z toho nič nebude.',
        'Jeden z nich odišiel skôr.',
        'Nie je s to pochopiť, čo sa stalo.',
      ],
    },
    SK_CIARKA_ZE: {
      bad: [
        ['Viem že máš pravdu.', 'Viem že', 'Viem, že máš pravdu.'],
        ['Povedal že príde zajtra.', 'Povedal že', 'Povedal, že príde zajtra.'],
        ['Zdá sa že bude pršať.', 'sa že', 'Zdá sa, že bude pršať.'],
        ['Hovorili sme o tom že sa presťahujeme.', 'tom že', 'Hovorili sme o tom, že sa presťahujeme.'],
      ],
      good: [
        'Viem, že máš pravdu.',
        'Povedal, že príde a že prinesie knihu.',
        'Nie že by sa mi to nepáčilo.',
        'Ešte že si prišiel načas.',
        'Že je to pravda, vie každý.',
      ],
    },
    SK_CIARKA_LEBO: {
      bad: [
        ['Neprišiel lebo bol chorý.', 'Neprišiel lebo', 'Neprišiel, lebo bol chorý.'],
        ['Zostali sme doma pretože pršalo.', 'doma pretože', 'Zostali sme doma, pretože pršalo.'],
        ['Smeje sa lebo má radosť.', 'sa lebo', 'Smeje sa, lebo má radosť.'],
      ],
      good: [
        'Neprišiel, lebo bol chorý.',
        'Pretože pršalo, zostali sme doma.',
        'Zostal doma, najmä preto, lebo pršalo.',
        'Prišiel len preto, lebo musel.',
        'Môžeš prísť dnes alebo zajtra.',
      ],
    },
    SK_MESIACE_DNI: {
      bad: [
        ['Narodil sa 5. Januára 1990.', 'Januára', 'Narodil sa 5. januára 1990.'],
        ['Stretneme sa v Pondelok ráno.', 'Pondelok', 'Stretneme sa v pondelok ráno.'],
        ['Dovolenku máme v Júli.', 'Júli', 'Dovolenku máme v júli.'],
        ['Schôdza bude 12. Októbra o desiatej.', 'Októbra', 'Schôdza bude 12. októbra o desiatej.'],
      ],
      good: [
        'Narodil sa 5. januára 1990.',
        'Stretneme sa v pondelok ráno.',
        'Pán Sobota príde zajtra a pani Piatková tiež.',
        'Január je najchladnejší mesiac.',
        'Bývame na Námestí 1. mája.',
      ],
    },
    SK_DATUM_MEDZERY: {
      bad: [
        ['Zmluva bola podpísaná 5.1.2024 v Nitre.', '5.1.2024', 'Zmluva bola podpísaná 5. 1. 2024 v Nitre.'],
        ['Prídem 12.januára večer.', '12.januára', 'Prídem 12. januára večer.'],
        ['Termín je 31.12.2025.', '31.12.2025', 'Termín je 31. 12. 2025.'],
      ],
      good: [
        'Zmluva bola podpísaná 5. 1. 2024 v Nitre.',
        'Prídem 12. januára večer.',
        'Nainštalujte verziu 2.14.2024.1 alebo novšiu.',
        'Adresa servera je 10.1.2024.5.',
      ],
    },
    SK_ROZSAH_POMLCKA: {
      bad: [
        ['V rokoch 1939-1945 boli vysoké školy zatvorené.', '1939-1945', 'V rokoch 1939–1945 boli vysoké školy zatvorené.'],
        ['Ľudovít Štúr (1815-1856) kodifikoval spisovnú slovenčinu.', '1815-1856', 'Ľudovít Štúr (1815–1856) kodifikoval spisovnú slovenčinu.'],
        ['V školskom roku 2023-2024 pribudlo žiakov.', '2023-2024', 'V školskom roku 2023–2024 pribudlo žiakov.'],
      ],
      good: [
        'V rokoch 1939–1945 boli vysoké školy zatvorené.',
        'Dátum zapíšte v tvare 2024-01-05.',
        'Súbor sa volá sprava-2023-2024.',
        'Volajte na číslo 2024-1999.',
      ],
    },
    SK_UVODZOVKY: {
      bad: [
        ['Povedal: "Prídem zajtra."', '"Prídem zajtra."', 'Povedal: „Prídem zajtra.“'],
        ['Čítali sme "Maroška" od Martina Rázusa.', '"Maroška"', 'Čítali sme „Maroška“ od Martina Rázusa.'],
        ['"Neviem," odpovedal ticho.', '"Neviem,"', '„Neviem,“ odpovedal ticho.'],
      ],
      good: [
        'Povedal: „Prídem zajtra.“',
        'Čítali sme „Maroška“ od Martina Rázusa.',
        'Monitor má uhlopriečku 24" a váži málo.',
      ],
    },
    SK_BOHEMIZMY: {
      bad: [
        ['Môžeš kľudne prísť aj zajtra.', 'kľudne', 'Môžeš pokojne prísť aj zajtra.'],
        ['Túto knihu vám doporučujem.', 'doporučujem', 'Túto knihu vám odporúčam.'],
        ['Jedná sa o vážny problém.', 'Jedná sa o', 'Ide o vážny problém.'],
        ['Naviac nemáme dosť času.', 'Naviac', 'Navyše nemáme dosť času.'],
        ['Včera som dostal dopis od sestry.', 'dopis', 'Včera som dostal list od sestry.'],
      ],
      good: [
        'Môžeš pokojne prísť aj zajtra.',
        'Túto knihu vám odporúčam.',
        'Ide o vážny problém.',
        'Poslal som doporučený list a chcem si s ňou dopisovať.',
        'Navyše nemáme dosť času.',
      ],
    },
    SK_SKRATKY: {
      bad: [
        ['Kúpil jablká, hrušky, slivky atď, a potom šiel domov.', 'atď', 'Kúpil jablká, hrušky, slivky atď., a potom šiel domov.'],
        ['Máme radi ovocie, napr jablká.', 'napr', 'Máme radi ovocie, napr. jablká.'],
        ['Je to tzv odborník na všetko.', 'tzv', 'Je to tzv. odborník na všetko.'],
      ],
      good: [
        'Kúpil jablká, hrušky, slivky atď., a potom šiel domov.',
        'Máme radi ovocie, napr. jablká.',
        'Je to tzv. odborník na všetko.',
      ],
    },
  },
  text: 'Včera večer som prišiel domov neskoro, pretože vlak mal takmer hodinu meškanie. Na stanici nebol skoro nikto a fúkal silný vietor. Suseda mi povedala, že zajtra bude ešte chladnejšie, a tak som si pripravil zimný kabát. Vážená pani Nováková, ďakujeme za Vašu objednávku zo dňa 5. januára 2024. Tovar odošleme v pondelok a doručený bude najneskôr v stredu. Keby sme mali viac času, radi by sme Vám ponúkli aj osobný odber. „Pôjdeš so mnou do kina?“ spýtal sa Peter. Odpovedala som, že večer ku mne príde stará mama, ale že v sobotu mám voľno. V rokoch 1939–1945 bola škola zatvorená, neskôr v nej sídlila knižnica. Podľa prieskumu ľudia čítajú menej, a to najmä preto, lebo trávia veľa času pri obrazovkách. Nie je pravda, že sa to nedá zmeniť. Kvôli dažďu sme zostali doma a hrali sme šach, karty, dámu atď. celé popoludnie. Kúpil si si lístok na vlak? Vezmi si so sebou dáždnik, lebo vraj bude pršať. Z toho, čo viem, sa dá usúdiť, že svet sa mení rýchlejšie, než si myslíme.',
};
