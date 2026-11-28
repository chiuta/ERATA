// CÍMKÉZETT értékelőkészlet a magyar szabályokhoz — a szabályok szerzője írta (NEM független).
// bad:  [szöveg, at, javított, nth?]  — `at` = a hibás rész (n-edik előfordulás), `javított` = a kijavított mondat.
export default {
  lang: 'hu',
  nth1: true, // al patrulea element al cazurilor «greșite» numără aparițiile de la 1 (convenția testelor rules-hu.test.mjs)
  rules: {
    HU_HELYESIRAS: {
      bad: [
        ['Holnap biztosan jó idő lessz a hegyekben.', 'lessz', 'Holnap biztosan jó idő lesz a hegyekben.'],
        ['Kérlek, mondd el mégegyszer a történetet.', 'mégegyszer', 'Kérlek, mondd el még egyszer a történetet.'],
        ['A nagymamám mindíg korán kel.', 'mindíg', 'A nagymamám mindig korán kel.'],
        ['Jónapot kívánok, uram!', 'Jónapot', 'Jó napot kívánok, uram!'],
        ['Nagyon kiváncsi vagyok az eredményre.', 'kiváncsi', 'Nagyon kíváncsi vagyok az eredményre.'],
        ['Mikor jösz haza a munkából?', 'jösz', 'Mikor jössz haza a munkából?'],
        ['Ezt semmi képpen nem engedhetjük meg.', 'semmi képpen', 'Ezt semmiképpen nem engedhetjük meg.'],
      ],
      good: [
        'Holnap biztosan jó idő lesz a hegyekben.',
        'Kérlek, mondd el még egyszer a történetet.',
        'A nagymamám mindig korán kel.',
        'Jó napot kívánok, uram!',
        'Mikor jössz haza a munkából?',
        'A gyerek szívesen játssza ezt a játékot, mert nagyon tetszik neki.',
      ],
    },
    HU_LY_J: {
      bad: [
        ['Még soha nem láttam ojan szép kertet.', 'ojan', 'Még soha nem láttam olyan szép kertet.'],
        ['Ez nagyon komoj hiba volt.', 'komoj', 'Ez nagyon komoly hiba volt.'],
        ['Holnap muszály korán kelnem.', 'muszály', 'Holnap muszáj korán kelnem.'],
        ['A szabájokat mindenkinek be kell tartania.', 'szabájokat', 'A szabályokat mindenkinek be kell tartania.'],
        ['Mijen színű az új autód?', 'Mijen', 'Milyen színű az új autód?'],
      ],
      good: [
        'Még soha nem láttam olyan szép kertet.',
        'Ez nagyon komoly hiba volt.',
        'Holnap muszáj korán kelnem.',
        'A füst majdnem megfojtotta a tűzoltót.',
        'A villám a régi fába sújtott, a folyó pedig kiáradt.',
      ],
    },
    HU_NEVELO_A_AZ: {
      bad: [
        ['Megettem a almát, amit hoztál.', 'a almát', 'Megettem az almát, amit hoztál.'],
        ['A ember sokszor téved.', 'A ember', 'Az ember sokszor téved.'],
        ['Kinyitottam a ablakot, mert meleg volt.', 'a ablakot', 'Kinyitottam az ablakot, mert meleg volt.'],
        ['Elolvastam a újságot reggeli közben.', 'a újságot', 'Elolvastam az újságot reggeli közben.'],
      ],
      good: [
        'Megettem az almát, amit hoztál.',
        'Az ember sokszor téved.',
        'A ház mellett áll a kerítés.',
        'A épület a főbejárattól balra található.',
        'A háromszög a oldala öt centiméter hosszú.',
        'A gyerek a 3. a osztályba jár.',
      ],
    },
    HU_VESSZO_HOGY: {
      bad: [
        ['Tudom hogy igazad van.', 'Tudom hogy', 'Tudom, hogy igazad van.'],
        ['Azt mondta hogy holnap eljön.', 'mondta hogy', 'Azt mondta, hogy holnap eljön.'],
        ['Remélem hogy sikerül a vizsgád.', 'Remélem hogy', 'Remélem, hogy sikerül a vizsgád.'],
        ['Nagyon örülök hogy találkoztunk.', 'örülök hogy', 'Nagyon örülök, hogy találkoztunk.'],
      ],
      good: [
        'Tudom, hogy igazad van.',
        'Azt mondta, hogy holnap eljön.',
        'Te hogy csinálod ezt?',
        'És hogy vagy mostanában?',
        'Hogy sikerült a vizsgád?',
        'Elment anélkül hogy köszönt volna.',
        'Nem tudom, hogy hogy történt.',
      ],
    },
    HU_VESSZO_HANEM: {
      bad: [
        ['Nem ő hanem a testvére jött el.', 'ő hanem', 'Nem ő, hanem a testvére jött el.'],
        ['Nem piros hanem kék kabátot vett.', 'piros hanem', 'Nem piros, hanem kék kabátot vett.'],
        ['Nemcsak okos hanem szorgalmas is.', 'okos hanem', 'Nemcsak okos, hanem szorgalmas is.'],
      ],
      good: [
        'Nem ő, hanem a testvére jött el.',
        'Nem piros, hanem kék kabátot vett.',
        'Hanem aztán nagy baj lett belőle.',
        'Nemcsak okos, hanem szorgalmas is.',
      ],
    },
    HU_HONAP_NAP_KISBETU: {
      bad: [
        ['A tanfolyam Januárban kezdődik.', 'Januárban', 'A tanfolyam januárban kezdődik.'],
        ['Jövő héten Pénteken találkozunk.', 'Pénteken', 'Jövő héten pénteken találkozunk.'],
        ['Az ünnepség Március 15-én lesz.', 'Március', 'Az ünnepség március 15-én lesz.'],
        ['A szerződés 2024. Május 3-án lépett életbe.', 'Május', 'A szerződés 2024. május 3-án lépett életbe.'],
      ],
      good: [
        'A tanfolyam januárban kezdődik.',
        'Január a leghidegebb hónap.',
        'Tegnap találkoztam Péntek Lászlóval.',
        'Az iroda az Október 6. utca sarkán van.',
        'Jövő héten pénteken találkozunk.',
        'A nagyapám a Vasárnapi Újság régi számait gyűjti.',
      ],
    },
    HU_DATUM_EVSZAM_PONT: {
      bad: [
        ['A szerződést 2024 március 15-én írtuk alá.', '2024', 'A szerződést 2024. március 15-én írtuk alá.'],
        ['Budapest, 2023 október 2.', '2023', 'Budapest, 2023. október 2.'],
        ['A gyűlés 1999 január 20-án volt.', '1999', 'A gyűlés 1999. január 20-án volt.'],
      ],
      good: [
        'A szerződést 2024. március 15-én írtuk alá.',
        'Ez 2024 márciusában történt.',
        'A város 1999 januárjában kapta meg a támogatást.',
        'Budapest, 2023. október 2.',
      ],
    },
    HU_DATUM_RAG: {
      bad: [
        ['A találkozó március 15.-én lesz.', '15.-én', 'A találkozó március 15-én lesz.'],
        ['A határidő június 20.-án jár le.', '20.-án', 'A határidő június 20-án jár le.'],
        ['A május 1.-jei felvonulás elmaradt.', '1.-jei', 'A május 1-jei felvonulás elmaradt.'],
        ['A pályázat beadható október 31.-ig.', '31.-ig', 'A pályázat beadható október 31-ig.'],
      ],
      good: [
        'A találkozó március 15-én lesz.',
        'A határidő június 20-án jár le.',
        'A fiam a 3.-ig jutott a versenyen.',
        'A május 1-jei felvonulás elmaradt.',
      ],
    },
    HU_ROVIDITES_PONT: {
      bad: [
        ['Vettem almát, körtét, szilvát stb, aztán hazamentem.', 'stb', 'Vettem almát, körtét, szilvát stb., aztán hazamentem.'],
        ['A teremben kb húsz ember ült.', 'kb', 'A teremben kb. húsz ember ült.'],
        ['Ez az ún szakértői vélemény semmit sem ér.', 'ún', 'Ez az ún. szakértői vélemény semmit sem ér.'],
      ],
      good: [
        'Vettem almát, körtét, szilvát stb., aztán hazamentem.',
        'A teremben kb. húsz ember ült.',
        'A letöltés sebessége 100 kb/s volt.',
        'A fájl mérete 20 kb körül van.',
      ],
    },
    HU_EVSZAM_NAGYKOTOJEL: {
      bad: [
        ['Az iskola 1990-1995 között épült.', '1990-1995', 'Az iskola 1990–1995 között épült.'],
        ['A háború (1914-1918) sok áldozatot követelt.', '1914-1918', 'A háború (1914–1918) sok áldozatot követelt.'],
        ['A 2019-2020 tanévben kevesebb diák volt.', '2019-2020', 'A 2019–2020 tanévben kevesebb diák volt.'],
      ],
      good: [
        'Az iskola 1990–1995 között épült.',
        'A fájl neve jelentes-2019-2020-vegleges.',
        'A dátum formátuma 2024-03-15 legyen.',
        'A telefonszám 2020-1990, a mellék 12.',
      ],
    },
    HU_IDEZOJEL: {
      bad: [
        ['Azt mondta: "Holnap jövök."', '"Holnap jövök."', 'Azt mondta: „Holnap jövök.”'],
        ['A "Toldi" című művet olvassuk.', '"Toldi"', 'A „Toldi” című művet olvassuk.'],
        ['"Nem tudom" – felelte halkan.', '"Nem tudom"', '„Nem tudom” – felelte halkan.'],
      ],
      good: [
        'Azt mondta: „Holnap jövök.”',
        'A „Toldi” című művet olvassuk.',
        'A képernyő átlója 24" volt.',
      ],
    },
    HU_PLEONAZMUS: {
      bad: [
        ['Szép az idő, de viszont hideg van.', 'de viszont', 'Szép az idő, viszont hideg van.'],
        ['Ez a legoptimálisabb megoldás.', 'a legoptimálisabb', 'Ez az optimális megoldás.'],
        ['Ez volna a legideálisabb helyszín.', 'a legideálisabb', 'Ez volna az ideális helyszín.'],
      ],
      good: [
        'Szép az idő, viszont hideg van.',
        'Ez az optimális megoldás.',
        'Szép az idő, de hideg van.',
      ],
    },
  },
  text: 'Tegnap este későn értem haza, mert a vonat majdnem egy órát késett. Az állomáson alig volt valaki, a szél pedig erősen fújt. A szomszédom azt mondta, hogy holnap még hidegebb lesz, ezért előkerestem a téli kabátomat. Tisztelt Ügyfelünk! Tájékoztatjuk, hogy a rendelését 2024. március 15-én feladtuk, a csomag várhatóan pénteken érkezik meg. Kérjük, hogy az átvételkor ellenőrizze a doboz épségét. Nem a futár, hanem a raktár felel a csomagolásért. „Hogy vagy?” – kérdezte Anna, amikor végre találkoztunk a kávézóban. Azt feleltem, hogy jól, csak kicsit fáradt vagyok. Az 1848–49-es szabadságharc emlékére minden évben ünnepséget tartanak a főtéren. A kutatás szerint az olvasás fejleszti a szókincset, javítja a figyelmet stb. Az ember néha nem is tudja, hogy mennyi mindent tanult egyetlen év alatt. Te hogy látod ezt a kérdést? Januárban kb. húsz könyvet rendeltünk a könyvtárnak, és szeretnénk, ha tavasszal újabbak érkeznének. Az a ház a domb tetején áll, ahonnan az egész völgyet be lehet látni.',
};
