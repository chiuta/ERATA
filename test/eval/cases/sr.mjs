// Означени скуп за српски (ћирилица и латиница) — написао аутор правила (НИЈЕ независан).
// bad:  [текст, at, исправљено, nth?]  — `at` = погрешан део, `исправљено` = реченица после примене предлога правила.
export default {
  lang: 'sr',
  rules: {
    SR_NEGACIJA: {
      bad: [
        ['Neznam gde sam ostavio ključeve.', 'Neznam', 'Ne znam gde sam ostavio ključeve.'],
        ['Он неможе да дође сутра.', 'неможе', 'Он не може да дође сутра.'],
        ['Ja ne ću ići na more ove godine.', 'ne ću', 'Ja neću ići na more ove godine.'],
        ['Молим вас, не мојте каснити.', 'не мојте', 'Молим вас, немојте каснити.'],
        ['Netreba žuriti sa odlukom.', 'Netreba', 'Ne treba žuriti sa odlukom.'],
      ],
      good: ['Ne znam gde sam ostavio ključeve.', 'То је немогуће урадити за један дан.', 'Neću ići, nemam vremena.', 'Његово незнање нас је изненадило.', 'Немојте каснити, молим вас.'],
    },
    SR_FUTUR: {
      bad: [
        ['Sutra bit ću kod kuće.', 'bit ću', 'Sutra biću kod kuće.'],
        ['Raditi ćemo do kasno.', 'Raditi ćemo', 'Radićemo do kasno.'],
        ['Они знати ће одговор.', 'знати ће', 'Они знаће одговор.'],
        ['Писат ћу ти сваке недеље.', 'Писат ћу', 'Писаћу ти сваке недеље.'],
      ],
      good: ['Sutra ću biti kod kuće.', 'Radićemo do kasno.', 'Мој брат ће доћи сутра.', 'Moći ću da dođem.', 'Ovaj put će biti bolje.', 'Власти ће одлучити сутра.'],
    },
    SR_PISANJE: {
      bad: [
        ['Ustvari, nije bilo tako.', 'Ustvari', 'U stvari, nije bilo tako.'],
        ['Узмимо, например, овај случај.', 'например', 'Узмимо, на пример, овај случај.'],
        ['Pođi samnom do prodavnice.', 'samnom', 'Pođi sa mnom do prodavnice.'],
        ['Чекао сам те сво време.', 'сво', 'Чекао сам те све време.'],
        ['Nebih to radio na tvom mestu.', 'Nebih', 'Ne bih to radio na tvom mestu.'],
        ['Obzirom na kišu, ostali smo kod kuće.', 'Obzirom na', 'S obzirom na kišu, ostali smo kod kuće.'],
        ['Он је најачи у разреду.', 'најачи', 'Он је најјачи у разреду.'],
        ['Nemam nikakvu sumlju u to.', 'sumlju', 'Nemam nikakvu sumnju u to.'],
        ['Претседник је одржао говор.', 'Претседник', 'Председник је одржао говор.'],
        ['Остаћу овде за увек.', 'за увек', 'Остаћу овде заувек.'],
      ],
      good: ['U stvari, nije bilo tako.', 'Пођи са мном до продавнице.', 'S obzirom na kišu, ostali smo kod kuće.', 'Чекао сам те све време.', 'Ne bih to radio na tvom mestu.', 'Predsednik je održao govor.', 'Небо је данас ведро.', 'Он је најјачи у разреду.'],
    },
    SR_C_CH: {
      bad: [
        ['Laku noč i lepo spavaj.', 'noč', 'Laku noć i lepo spavaj.'],
        ['Он је веч отишао.', 'веч', 'Он је већ отишао.'],
        ['Hoču da ti pomognem.', 'Hoču', 'Hoću da ti pomognem.'],
        ['Желим ти много среће и срече.', 'срече', 'Желим ти много среће и среће.'],
        ['Moramo iči odmah.', 'iči', 'Moramo ići odmah.'],
        ['То није могуче.', 'могуче', 'То није могуће.'],
      ],
      good: ['Laku noć i lepo spavaj.', 'Он је већ отишао.', 'Dete uči svako veče.', 'Причи је дошао крај.', 'Hoću da ti pomognem.', 'Черкези живе на Кавказу.'],
    },
    SR_BIH: {
      bad: [
        ['Ja bi voleo da dođem.', 'Ja bi', 'Ja bih voleo da dođem.'],
        ['Ми би радо помогли.', 'Ми би', 'Ми бисмо радо помогли.'],
        ['Mislim da vi bi mogli više.', 'vi bi', 'Mislim da vi biste mogli više.'],
        ['Kad bi smo znali, došli bismo.', 'bi smo', 'Kad bismo znali, došli bismo.'],
      ],
      good: ['Ja bih voleo da dođem.', 'Ми бисмо радо помогли.', 'Ja bi trebalo da krenem ranije.', 'Он би дошао да може.', 'Vi biste to znali.', 'Жао ми би што оде.'],
    },
    SR_SREDSTVO: {
      bad: [
        ['Idem sa autobusom na posao.', 'sa autobusom', 'Idem autobusom na posao.'],
        ['Путујемо са возом до Ниша.', 'са возом', 'Путујемо возом до Ниша.'],
        ['Pišem sa olovkom.', 'sa olovkom', 'Pišem olovkom.'],
      ],
      good: ['Idem autobusom na posao.', 'Имамо проблем са аутобусом.', 'Idem sa bratom u bioskop.', 'Путујемо возом до Ниша.'],
    },
    SR_ZAREZ_ALI: {
      bad: [
        ['Hteo sam da dođem ali nisam stigao.', 'dođem ali', 'Hteo sam da dođem, ali nisam stigao.'],
        ['Мали је али је јак.', 'је али', 'Мали је, али је јак.'],
        ['Stan je skup ali lep.', 'skup ali', 'Stan je skup, ali lep.'],
      ],
      good: ['Hteo sam da dođem, ali nisam stigao.', 'Али то није све.', 'Pitao je: „Ali zašto?”', 'Мали је, али је јак.'],
    },
    SR_MESECI_DANI: {
      bad: [
        ['Rođen je 5. Marta 1990. godine.', 'Marta', 'Rođen je 5. marta 1990. godine.'],
        ['Видимо се у Понедељак.', 'Понедељак', 'Видимо се у понедељак.'],
        ['Letovanje počinje u Julu.', 'Julu', 'Letovanje počinje u julu.'],
        ['Дошао је 21. Октобра.', 'Октобра', 'Дошао је 21. октобра.'],
      ],
      good: ['Rođen je 5. marta 1990. godine.', 'Marta je došla u ponedeljak.', 'Јул је најтоплији месец.', 'Видимо се у понедељак.', 'Do Petka je stiglo pismo.'],
    },
    SR_REDNI_BROJ: {
      bad: [
        ['Sastanak je 12 maja u podne.', '12', 'Sastanak je 12. maja u podne.'],
        ['Рођена је 3 јула 1985. године.', '3', 'Рођена је 3. јула 1985. године.'],
        ['To se desilo 1999 godine.', '1999', 'To se desilo 1999. godine.'],
      ],
      good: ['Sastanak je 12. maja u podne.', 'То се десило 1999. године.', 'Čekao je 15 godina.', 'Купио је 3 књиге у мају.'],
    },
    SR_CRTA_OPSEG: {
      bad: [
        ['Rat je trajao 1914-1918.', '1914-1918', 'Rat je trajao 1914–1918.'],
        ['У периоду 1990-1995 живео је у Нишу.', '1990-1995', 'У периоду 1990–1995 живео је у Нишу.'],
        ['Školska 2023-2024 počinje u septembru.', '2023-2024', 'Školska 2023–2024 počinje u septembru.'],
      ],
      good: ['Rat je trajao 1914–1918.', 'Datum je 2024-05-17.', 'Број телефона је 011-2345-678.', 'Šifra je 2020-1999.'],
    },
    SR_NAVODNICI: {
      bad: [
        ['Rekao je "dobro" i otišao.', '"dobro"', 'Rekao je „dobro” i otišao.'],
        ['Читам роман "На Дрини ћуприја".', '"На Дрини ћуприја"', 'Читам роман „На Дрини ћуприја”.'],
        ['"Dođi sutra", rekla je.', '"Dođi sutra"', '„Dođi sutra”, rekla je.'],
      ],
      good: ['Rekao je „dobro” i otišao.', 'Читам роман „На Дрини ћуприја”.', 'Ekran od 15" je sasvim dovoljan.'],
    },
    SR_PLEONAZAM: {
      bad: [
        ['Čak štaviše, nije ni došao.', 'Čak štaviše', 'Štaviše, nije ni došao.'],
        ['Било је око десетак људи.', 'око десетак', 'Било је десетак људи.'],
        ['To je najoptimalnije rešenje.', 'najoptimalnije', 'To je optimalno rešenje.'],
        ['Често пута сам га виђао.', 'Често пута', 'Често сам га виђао.'],
      ],
      good: ['Štaviše, nije ni došao.', 'Било је десетак људи.', 'To je optimalno rešenje.', 'Први пут сам овде.', 'Било је око десет људи.'],
    },
    SR_MESANO_PISMO: {
      bad: [
        ['Мajка је дошла кући.', 'Мajка', 'Мајка је дошла кући.'],
        ['Ово је пoсао за тебе.', 'пoсао', 'Ово је посао за тебе.'],
        ['Vidimo se sutrа.', 'sutrа', 'Vidimo se sutra.'],
      ],
      good: ['Мајка је дошла кући.', 'Kupio je iPhone у радњи.', 'Vidimo se sutra.', 'Користи Facebook-ов налог.'],
    },
  },
  // Исправан текст (оба писма, различити регистри): правила за српски не смеју дати ниједну узбуну.
  correct: [
    'Јуче сам се вратио кући касно, јер је воз каснио скоро сат времена. На станици није било никога, а ветар је дувао све јаче. Не знам зашто, али увек ми се деси нешто слично када путујем возом. Моја сестра каже: „Требало би да кренеш раније.” У праву је, наравно. Састанак је заказан за 12. мај 2025. године, у понедељак, па ћу морати добро да се припремим. Ја бих волео да дођу сви, али неки неће моћи. С обзиром на гужву, идемо аутобусом. Период 1990–1995. био је тежак за целу земљу.',
    'Poštovani gospodine Petroviću, obaveštavamo Vas da je Vaš zahtev primljen 3. marta. U stvari, rešenje ćete dobiti najkasnije do petka. Ako budete imali pitanja, pišite nam; odgovorićemo u najkraćem roku. Deca su se igrala u dvorištu, a baka je spremala ručak: supu, pečenje i salatu. Biće lepo vreme, kažu, pa bismo mogli da odemo na izlet. Ne bih želeo da zakasnimo, zato ćemo krenuti već u sedam. Hoću da vidim reku, šumu i stari most.',
  ].join('\n'),
};
