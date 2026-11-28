// Označeni skup za hrvatski — napisao autor pravila (NIJE neovisan).
// bad:  [tekst, at, ispravljeno, nth?]  — `at` = pogrešan dio, `ispravljeno` = rečenica nakon primjene prijedloga pravila.
export default {
  lang: 'hr',
  rules: {
    HR_NEGACIJA: {
      bad: [
        ['Neznam gdje sam ostavio ključeve.', 'Neznam', 'Ne znam gdje sam ostavio ključeve.'],
        ['On nemože doći sutra.', 'nemože', 'On ne može doći sutra.'],
        ['Molim vas, ne mojte kasniti.', 'ne mojte', 'Molim vas, nemojte kasniti.'],
        ['Netreba žuriti s odlukom.', 'Netreba', 'Ne treba žuriti s odlukom.'],
      ],
      good: ['Ne znam gdje sam ostavio ključeve.', 'To je nemoguće napraviti u jednom danu.', 'Neću ići, nemam vremena.', 'Njegovo nas je neznanje iznenadilo.', 'Ne ću ići, rekao je.'],
    },
    HR_FUTUR: {
      bad: [
        ['Sutra biti ću kod kuće.', 'biti ću', 'Sutra bit ću kod kuće.'],
        ['Raditi ćemo do kasno.', 'Raditi ćemo', 'Radit ćemo do kasno.'],
        ['Oni će doći, a mi radićemo.', 'radićemo', 'Oni će doći, a mi radit ćemo.'],
        ['Vidjeti ćeš da imam pravo.', 'Vidjeti ćeš', 'Vidjet ćeš da imam pravo.'],
        ['Bićete zadovoljni uslugom.', 'Bićete', 'Bit ćete zadovoljni uslugom.'],
      ],
      good: ['Sutra ću biti kod kuće.', 'Radit ćemo do kasno.', 'Moj brat će doći sutra.', 'Moći ću doći.', 'Pomogao je živom biću.', 'Kupio je pisaću mašinu i igraću konzolu.', 'Vlasti će odlučiti sutra.'],
    },
    HR_PISANJE: {
      bad: [
        ['Pođi samnom do trgovine.', 'samnom', 'Pođi sa mnom do trgovine.'],
        ['Nebih to radio na tvojem mjestu.', 'Nebih', 'Ne bih to radio na tvojem mjestu.'],
        ['Obzirom na kišu, ostali smo kod kuće.', 'Obzirom na', 'S obzirom na kišu, ostali smo kod kuće.'],
        ['On je najači u razredu.', 'najači', 'On je najjači u razredu.'],
        ['Nemam nikakvu sumlju u to.', 'sumlju', 'Nemam nikakvu sumnju u to.'],
        ['Pretsjednik je održao govor.', 'Pretsjednik', 'Predsjednik je održao govor.'],
        ['Ostat ću ovdje za uvijek.', 'za uvijek', 'Ostat ću ovdje zauvijek.'],
        ['Vjerovatno će kasniti.', 'Vjerovatno', 'Vjerojatno će kasniti.'],
      ],
      good: ['Pođi sa mnom do trgovine.', 'S obzirom na kišu, ostali smo kod kuće.', 'Ne bih to radio na tvojem mjestu.', 'Predsjednik je održao govor.', 'Nebo je danas vedro.', 'On je najjači u razredu.', 'Vjerojatno će kasniti.'],
    },
    HR_C_CH: {
      bad: [
        ['Laku noč i lijepo spavaj.', 'noč', 'Laku noć i lijepo spavaj.'],
        ['On je več otišao.', 'več', 'On je već otišao.'],
        ['Hoču ti pomoći.', 'Hoču', 'Hoću ti pomoći.'],
        ['Moramo iči odmah.', 'iči', 'Moramo ići odmah.'],
        ['To nije moguče.', 'moguče', 'To nije moguće.'],
        ['Stiglo je dvije tisuče ljudi.', 'tisuče', 'Stiglo je dvije tisuće ljudi.'],
      ],
      good: ['Laku noć i lijepo spavaj.', 'On je već otišao.', 'Dijete uči svaku večer.', 'Priči je došao kraj.', 'Hoću ti pomoći.', 'Opčinila ga je svojim glasom.'],
    },
    HR_IJE_JE: {
      bad: [
        ['Uvjek kasni na posao.', 'Uvjek', 'Uvijek kasni na posao.'],
        ['Danas je ljepo vrijeme.', 'ljepo', 'Danas je lijepo vrijeme.'],
        ['Nemam vrjeme za to.', 'vrjeme', 'Nemam vrijeme za to.'],
        ['Popio je čašu mljeka.', 'mljeka', 'Popio je čašu mlijeka.'],
        ['Cjena kruha opet raste.', 'Cjena', 'Cijena kruha opet raste.'],
        ['Podnio je zahtijev za godišnji odmor.', 'zahtijev', 'Podnio je zahtjev za godišnji odmor.'],
        ['Dijeca se igraju u parku.', 'Dijeca', 'Djeca se igraju u parku.'],
        ['Svatko je na svom mijestu.', 'mijestu', 'Svatko je na svom mjestu.'],
        ['Putovao je po cijelom svjetu.', 'svjetu', 'Putovao je po cijelom svijetu.'],
      ],
      good: ['Uvijek kasni na posao.', 'Danas je lijepo vrijeme.', 'Ljepota je u oku promatrača.', 'Novi cjenik vrijedi od sutra.', 'Rječnik je na stolu, a svjetovi su daleko.', 'To je njegovo životno djelo.', 'Čovjek je sjeo na pijesak i ispunio uvjet.', 'Ona je ljepša od sestre.'],
    },
    HR_BIH: {
      bad: [
        ['Ja bi volio doći.', 'Ja bi', 'Ja bih volio doći.'],
        ['Mi bi rado pomogli.', 'Mi bi', 'Mi bismo rado pomogli.'],
        ['Mislim da vi bi mogli više.', 'vi bi', 'Mislim da vi biste mogli više.'],
        ['Kad bi smo znali, došli bismo.', 'bi smo', 'Kad bismo znali, došli bismo.'],
      ],
      good: ['Ja bih volio doći.', 'Mi bismo rado pomogli.', 'Ja bi trebalo da krenem ranije.', 'On bi došao da može.', 'Vi biste to znali.'],
    },
    HR_S_SA: {
      bad: [
        ['Idem u kino s sestrom.', 's sestrom', 'Idem u kino sa sestrom.'],
        ['Pođi s mnom do grada.', 's mnom', 'Pođi sa mnom do grada.'],
        ['Krenuo je k kući.', 'k kući', 'Krenuo je ka kući.'],
        ['Došao je sa ocem i majkom.', 'sa ocem', 'Došao je s ocem i majkom.'],
        ['S Zagrebom nas veže mnogo toga.', 'S Zagrebom', 'Sa Zagrebom nas veže mnogo toga.'],
      ],
      good: ['Idem u kino sa sestrom.', 'Došao je s ocem i majkom.', 'Krenuo je k moru.', 'Vitamin K koristi zdravlju.', 'Klasa S služi kao uzor.', 'Pođi sa mnom do grada.', 'Kava sa i bez šećera.', 'Razgovarao je s prijateljem i sa psom.'],
    },
    HR_ZAREZ_ALI: {
      bad: [
        ['Htio sam doći ali nisam stigao.', 'doći ali', 'Htio sam doći, ali nisam stigao.'],
        ['Malen je ali je jak.', 'je ali', 'Malen je, ali je jak.'],
        ['Stan je skup ali lijep.', 'skup ali', 'Stan je skup, ali lijep.'],
      ],
      good: ['Htio sam doći, ali nisam stigao.', 'Ali to nije sve.', 'Pitao je: „Ali zašto?”', 'Malen je, ali je jak.'],
    },
    HR_MJESECI_DANI: {
      bad: [
        ['Rođen je 5. Ožujka 1990. godine.', 'Ožujka', 'Rođen je 5. ožujka 1990. godine.'],
        ['Vidimo se u Ponedjeljak.', 'Ponedjeljak', 'Vidimo se u ponedjeljak.'],
        ['Ljetovanje počinje u Srpnju.', 'Srpnju', 'Ljetovanje počinje u srpnju.'],
        ['Došao je 21. Listopada.', 'Listopada', 'Došao je 21. listopada.'],
      ],
      good: ['Rođen je 5. ožujka 1990. godine.', 'Srpanj je najtopliji mjesec.', 'Vidimo se u ponedjeljak.', 'Do Petka je stiglo pismo.', 'Veliki petak pada u travnju.'],
    },
    HR_REDNI_BROJ: {
      bad: [
        ['Sastanak je 12 svibnja u podne.', '12', 'Sastanak je 12. svibnja u podne.'],
        ['Rođena je 3 srpnja 1985. godine.', '3', 'Rođena je 3. srpnja 1985. godine.'],
        ['To se dogodilo 1999 godine.', '1999', 'To se dogodilo 1999. godine.'],
      ],
      good: ['Sastanak je 12. svibnja u podne.', 'To se dogodilo 1999. godine.', 'Čekao je 15 godina.', 'Kupio je 3 knjige u svibnju.'],
    },
    HR_NAVODNICI: {
      bad: [
        ['Rekao je "dobro" i otišao.', '"dobro"', 'Rekao je „dobro” i otišao.'],
        ['Čitam roman "Povratak Filipa Latinovicza".', '"Povratak Filipa Latinovicza"', 'Čitam roman „Povratak Filipa Latinovicza”.'],
        ['"Dođi sutra", rekla je.', '"Dođi sutra"', '„Dođi sutra”, rekla je.'],
      ],
      good: ['Rekao je „dobro” i otišao.', 'Čitam roman »Povratak Filipa Latinovicza«.', 'Zaslon od 15" sasvim je dovoljan.'],
    },
    HR_PLEONAZAM: {
      bad: [
        ['Čak štoviše, nije ni došao.', 'Čak štoviše', 'Štoviše, nije ni došao.'],
        ['Bilo je oko desetak ljudi.', 'oko desetak', 'Bilo je desetak ljudi.'],
        ['To je najoptimalnije rješenje.', 'najoptimalnije', 'To je optimalno rješenje.'],
        ['Često puta sam ga viđao.', 'Često puta', 'Često sam ga viđao.'],
      ],
      good: ['Štoviše, nije ni došao.', 'Bilo je desetak ljudi.', 'To je optimalno rješenje.', 'Prvi put sam ovdje.', 'Bilo je oko deset ljudi.'],
    },
  },
  // Ispravan tekst (različiti registri): pravila za hrvatski ne smiju dati nijednu uzbunu.
  correct: [
    'Jučer sam se vratio kući kasno jer je vlak kasnio gotovo sat vremena. Na kolodvoru nije bilo nikoga, a vjetar je puhao sve jače. Ne znam zašto, ali uvijek mi se dogodi nešto slično kad putujem vlakom. Moja sestra kaže: „Trebao bi krenuti ranije.” U pravu je, naravno. Sastanak je zakazan za 12. svibnja 2025. godine, u ponedjeljak, pa ću se morati dobro pripremiti. Ja bih volio da dođu svi, ali neki neće moći. S obzirom na gužvu, idemo autobusom.',
    'Poštovani gospodine Horvat, obavještavamo Vas da je Vaš zahtjev zaprimljen 3. ožujka. Rješenje ćete dobiti najkasnije do petka. Ako budete imali pitanja, pišite nam; odgovorit ćemo u najkraćem roku. Djeca su se igrala u dvorištu sa psom, a baka je s ocem spremala ručak: juhu, pečenje i salatu. Bit će lijepo vrijeme, kažu, pa bismo mogli otići na izlet. Ne bih želio da zakasnimo, zato ćemo krenuti već u sedam. Hoću vidjeti rijeku, šumu i stari most; cijena karte nije visoka, a svijet je odande lijep.',
  ].join('\n'),
};
