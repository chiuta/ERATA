// OZNAČENÁ hodnoticí sada pro česká pravidla — napsal ji autor pravidel (NENÍ nezávislá).
// bad:  [text, at, opraveno, nth?]  — `at` = chybný úsek (n-tý výskyt), `opraveno` = opravená věta.
export default {
  lang: 'cs',
  nth1: true, // al patrulea element al cazurilor «greșite» numără aparițiile de la 1 (convenția testelor rules-cs.test.mjs)
  rules: {
    CS_PRAVOPIS: {
      bad: [
        ['To je jen vyjímka z pravidla.', 'vyjímka', 'To je jen výjimka z pravidla.'],
        ['Používáme standartní postup.', 'standartní', 'Používáme standardní postup.'],
        ['Narozdíl od bratra rád čte.', 'Narozdíl', 'Na rozdíl od bratra rád čte.'],
        ['Mluvil jsem s oběmi sestrami.', 'oběmi', 'Mluvil jsem s oběma sestrami.'],
        ['Přišel se dvěmi kufry.', 'dvěmi', 'Přišel se dvěma kufry.'],
        ['Všechno je vpořádku, neboj se.', 'vpořádku', 'Všechno je v pořádku, neboj se.'],
      ],
      good: [
        'To je jen výjimka z pravidla.',
        'Používáme standardní postup.',
        'Na rozdíl od bratra rád čte.',
        'Lékař musel vyjímat třísku pinzetou.',
        'Mluvil jsem s oběma sestrami a přišel se dvěma kufry.',
      ],
    },
    CS_BY_JSME: {
      bad: [
        ['Rádi by jsme vás pozvali na večeři.', 'by jsme', 'Rádi bychom vás pozvali na večeři.'],
        ['Chtěl bych, aby jste přišli včas.', 'aby jste', 'Chtěl bych, abyste přišli včas.'],
        ['Kdyby jsi měl čas, zavolej mi.', 'Kdyby jsi', 'Kdybys měl čas, zavolej mi.'],
        ['My bysme to udělali jinak.', 'bysme', 'My bychom to udělali jinak.'],
        ['Měl by jsi se omluvit.', 'by jsi se', 'Měl by ses omluvit.'],
      ],
      good: [
        'Rádi bychom vás pozvali na večeři.',
        'Chtěl bych, abyste přišli včas.',
        'Kdybys měl čas, zavolej mi.',
        'Měl by ses omluvit.',
        'Řekl, že jsme přišli pozdě, aby nás potrestal.',
      ],
    },
    CS_ME_MNE: {
      bad: [
        ['Přijď ke mě zítra večer.', 'ke mě', 'Přijď ke mně zítra večer.'],
        ['Udělal to kvůli mě.', 'kvůli mě', 'Udělal to kvůli mně.'],
        ['Koupil to pro mně.', 'pro mně', 'Koupil to pro mě.'],
        ['Odešli beze mně.', 'beze mně', 'Odešli beze mě.'],
        ['Sedni si vedle mně.', 'vedle mně', 'Sedni si vedle mě.'],
      ],
      good: [
        'Přijď ke mně zítra večer.',
        'Koupil to pro mě.',
        'Mluvili o mně celý večer.',
        'Bojí se o mě.',
        'Na mně to nezáleží, ale na mě se nezlob.',
      ],
    },
    CS_S_Z: {
      bad: [
        ['Půjdeš ze mnou do kina?', 'ze mnou', 'Půjdeš se mnou do kina?'],
        ['Chtěl bych z tebou mluvit.', 'z tebou', 'Chtěl bych s tebou mluvit.'],
        ['Byli jsme z nimi na výletě.', 'z nimi', 'Byli jsme s nimi na výletě.'],
        ['Počítám z tím, že přijdeš.', 'z tím', 'Počítám s tím, že přijdeš.'],
      ],
      good: [
        'Půjdeš se mnou do kina?',
        'Chtěl bych s tebou mluvit.',
        'Vyšla z ní jen pára.',
        'Z toho nic nebude.',
      ],
    },
    CS_S_SEBOU: {
      bad: [
        ['Vezmi si sebou deštník.', 'Vezmi si sebou', 'Vezmi si s sebou deštník.'],
        ['Vzal sebou i psa.', 'Vzal sebou', 'Vzal s sebou i psa.'],
        ['Děti si berou sebou svačinu.', 'berou sebou', 'Děti si berou s sebou svačinu.'],
      ],
      good: [
        'Vezmi si s sebou deštník.',
        'Ryba sebou mrskala na břehu.',
        'Měli mezi sebou dlouhý spor.',
        'Zavřel za sebou dveře.',
      ],
    },
    CS_CARKA_ZE: {
      bad: [
        ['Vím že máš pravdu.', 'Vím že', 'Vím, že máš pravdu.'],
        ['Řekl že přijde zítra.', 'Řekl že', 'Řekl, že přijde zítra.'],
        ['Zdá se že bude pršet.', 'se že', 'Zdá se, že bude pršet.'],
        ['Mluvili jsme o tom že se přestěhujeme.', 'tom že', 'Mluvili jsme o tom, že se přestěhujeme.'],
      ],
      good: [
        'Vím, že máš pravdu.',
        'Řekl, že přijde a že přinese knihu.',
        'Ne že by se mi to nelíbilo.',
        'Ještě že jsi přišel včas.',
        'Že je to pravda, ví každý.',
      ],
    },
    CS_CARKA_PROTOZE: {
      bad: [
        ['Nepřišel protože byl nemocný.', 'Nepřišel protože', 'Nepřišel, protože byl nemocný.'],
        ['Zůstali jsme doma poněvadž pršelo.', 'doma poněvadž', 'Zůstali jsme doma, poněvadž pršelo.'],
        ['Směje se protože má radost.', 'se protože', 'Směje se, protože má radost.'],
      ],
      good: [
        'Nepřišel, protože byl nemocný.',
        'Protože pršelo, zůstali jsme doma.',
        'Zůstal doma, hlavně protože pršelo.',
        'Odešel brzy, a protože spěchal, nestihl se rozloučit.',
        'Přišel jen protože musel.',
      ],
    },
    CS_MESICE_DNY: {
      bad: [
        ['Narodil se 5. Ledna 1990.', 'Ledna', 'Narodil se 5. ledna 1990.'],
        ['Sejdeme se v Pondělí ráno.', 'Pondělí', 'Sejdeme se v pondělí ráno.'],
        ['Dovolenou máme v Červenci.', 'Červenci', 'Dovolenou máme v červenci.'],
        ['Schůze bude 12. Října v deset hodin.', 'Října', 'Schůze bude 12. října v deset hodin.'],
      ],
      good: [
        'Narodil se 5. ledna 1990.',
        'Sejdeme se v pondělí ráno.',
        'Pan Sobota přijde zítra a paní Pátková také.',
        'Leden je nejchladnější měsíc.',
        'Bydlíme v ulici 28. října.',
      ],
    },
    CS_DATUM_MEZERY: {
      bad: [
        ['Smlouva byla podepsána 5.1.2024 v Brně.', '5.1.2024', 'Smlouva byla podepsána 5. 1. 2024 v Brně.'],
        ['Přijedu 12.ledna večer.', '12.ledna', 'Přijedu 12. ledna večer.'],
        ['Termín je 31.12.2025.', '31.12.2025', 'Termín je 31. 12. 2025.'],
      ],
      good: [
        'Smlouva byla podepsána 5. 1. 2024 v Brně.',
        'Přijedu 12. ledna večer.',
        'Nainstalujte verzi 2.14.2024.1 nebo novější.',
        'Adresa serveru je 10.1.2024.5.',
      ],
    },
    CS_ROZSAH_POMLCKA: {
      bad: [
        ['V letech 1939-1945 byly vysoké školy zavřené.', '1939-1945', 'V letech 1939–1945 byly vysoké školy zavřené.'],
        ['Karel IV. (1316-1378) založil univerzitu.', '1316-1378', 'Karel IV. (1316–1378) založil univerzitu.'],
        ['Ve školním roce 2023-2024 přibylo žáků.', '2023-2024', 'Ve školním roce 2023–2024 přibylo žáků.'],
      ],
      good: [
        'V letech 1939–1945 byly vysoké školy zavřené.',
        'Datum zapište ve tvaru 2024-01-05.',
        'Soubor se jmenuje zprava-2023-2024.',
        'Volejte na číslo 2024-1999.',
      ],
    },
    CS_UVOZOVKY: {
      bad: [
        ['Řekl: "Přijdu zítra."', '"Přijdu zítra."', 'Řekl: „Přijdu zítra.“'],
        ['Četli jsme "Babičku" od Boženy Němcové.', '"Babičku"', 'Četli jsme „Babičku“ od Boženy Němcové.'],
        ['"Nevím," odpověděl tiše.', '"Nevím,"', '„Nevím,“ odpověděl tiše.'],
      ],
      good: [
        'Řekl: „Přijdu zítra.“',
        'Četli jsme „Babičku“ od Boženy Němcové.',
        'Monitor má úhlopříčku 24" a váží málo.',
      ],
    },
    CS_PLEONASMUS: {
      bad: [
        ['Hledáme nejoptimálnější řešení.', 'nejoptimálnější', 'Hledáme optimální řešení.'],
        ['Přišlo asi cca dvacet lidí.', 'asi cca', 'Přišlo asi dvacet lidí.'],
        ['Hlavní protagonista filmu je detektiv.', 'Hlavní protagonista', 'Protagonista filmu je detektiv.'],
      ],
      good: [
        'Hledáme optimální řešení.',
        'Přišlo asi dvacet lidí.',
        'Protagonista filmu je detektiv.',
        'Hlavní hrdina filmu je detektiv.',
      ],
    },
    CS_ZKRATKY: {
      bad: [
        ['Koupil jablka, hrušky, švestky atd, a pak šel domů.', 'atd', 'Koupil jablka, hrušky, švestky atd., a pak šel domů.'],
        ['Máme rádi ovoce, např jablka.', 'např', 'Máme rádi ovoce, např. jablka.'],
        ['Podrobnosti viz. příloha číslo dvě.', 'viz.', 'Podrobnosti viz příloha číslo dvě.'],
        ['Je to tzv odborník na všechno.', 'tzv', 'Je to tzv. odborník na všechno.'],
      ],
      good: [
        'Koupil jablka, hrušky, švestky atd., a pak šel domů.',
        'Máme rádi ovoce, např. jablka.',
        'Podrobnosti viz příloha číslo dvě.',
        'Hraje za TJ Sokol.',
      ],
    },
  },
  text: 'Včera večer jsem přijel domů pozdě, protože vlak měl skoro hodinu zpoždění. Na nádraží nebyl téměř nikdo a foukal silný vítr. Sousedka mi řekla, že zítra bude ještě chladněji, a tak jsem si připravil zimní kabát. Vážená paní Nováková, děkujeme za Vaši objednávku ze dne 5. ledna 2024. Zboží odešleme v pondělí a doručeno bude nejpozději ve středu. Kdybychom měli více času, rádi bychom Vám nabídli i osobní odběr. „Půjdeš se mnou do kina?“ zeptal se Petr. Odpověděla jsem, že ke mně večer přijde babička, ale že v sobotu mám volno. V letech 1939–1945 byla škola zavřená, později v ní sídlila knihovna. Podle průzkumu lidé čtou méně, a to zejména protože tráví hodně času u obrazovek. Bez výjimky platí, že kdo se chce něco naučit, musí být trpělivý. Vezmi si s sebou deštník, kdyby náhodou pršelo. Na rozdíl od loňska je letos úroda jablek, hrušek, švestek atd. opravdu bohatá. Setkal se se mnou u mě doma a mluvili jsme o tom, že svět se mění rychleji, než si myslíme.',
};
