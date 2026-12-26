# Dnevnik promjena

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · **Hrvatski** · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Verzija: 0.5.2 · Posljednje ažuriranje: 26. prosinca 2026.

## 0.5.2 — 2026-12-26
### Dodano
- Gumb **„Provjeri novu verziju”** u skočnom prozoru, na svih 27 jezika sučelja. Samo kad se pritisne, od `api.github.com` traži popis izdanja i javlja postoji li novije; ništa se ne preuzima niti instalira. GitHub tada vidi vašu IP adresu. Politika sigurnosti sadržaja sada dopušta i veze s `api.github.com`, i ni s jednom drugom vanjskom adresom; nema nove dozvole.

## 0.5.1 — 2026-11-28
### Promijenjeno
- **Sigurnosna revizija.** Razmjena poruka između skripte stranice i pozadinske skripte je ograničena; politika sigurnosti sadržaja zaključava stranice proširenja (bez udaljenih skripti, okvira i podataka); neobvezno preoblikovanje lokalnim modelom prihvaća samo obične http adrese `localhost` / `127.0.0.1`, bez vjerodajnica, i odbija preusmjeravanja; izgradnja je ponovljiva i ne uspijeva pri svakom drugom mrežnom pozivu, evalu ili umetanju HTML-a; `LICENSE` i `NOTICE` nalaze se u paketu; CI akcije vezane su uz SHA-ove commitova.
- **Licencije rječnika.** Za svaki rječnik isporučuju se obavijesti o licenciji; bugarski se sada distribuira pod GPL-2.0 (fiksirana revizija izvora sadrži samo taj tekst; trostruku licenciju potvrđuju samo metapodaci npm-a) i ulazi u popis „samo GPL“; za hrvatski README bilježi da verzija LGPL-a u izvoru nije navedena.

### Ispravljeno
- **Dokumentacija, prijevodi i web-stranica:** naredba za instalaciju u Safari (`dist/safari`), zastarjele ili neprovjerene tvrdnje u usporedbama, veličine i verzije, redak sa zahtjevima, ispravci miješanih pisama i terminologije u sučelju i README-ima, tekst o privatnosti u skladu sa stvarnim dozvolama, meta oznake stranice, raspored zdesna nalijevo i prelijevanje na malim zaslonima.
- Razni ispravci iz revizija jezgre i proširenja.

## 0.5.0 — 2026-11-28
### Dodano
- **27 jezika**: esperanto i latinski pridružuju se 25 jezika iz verzije 0.4.0 (sučelje, README, prezentacijska stranica, paketi pravila, rječnici). Njihovi prijevodi su strojni i još ih nisu pregledali izvorni govornici (najniža pouzdanost: latinski, te rue, rmy, crh, yi; umjerena: hy, sq).
- **Ugrađeni Hunspell rječnici za svih 27 jezika** (30 datoteka rječnika: en-GB, pt-PT i srpski latinicom su varijante). Prije su bili ugrađeni samo ro, en, fr, es i pt. Svaki rječnik zadržava vlastitu licenciju, navedenu zajedno s verzijom, datumom izvornika i SHA-256 u `dict/LICENSES.md` i `dict/meta.json`; nekoliko ih je samo pod GPL-om (de, it, cs, bg, mk, eo, la, sq, yi, crh) i isporučuje se pod GPL-om, a ne MIT-om.
- **Djelomični popisi riječi** koje je projekt izradio iz slobodnih izvora za krimskotatarski, rusinski i romski (pokrivenost oko 92–94 % tekstova iz iste domene, 44–67 % tehničkih tekstova). Provjera pravopisa s njima je **zadano isključena**; opcija je uključuje i prikazuje samo diskretne savjete.
- Vlastiti paketi pravila za svih 27 jezika (oko 270 jezično specifičnih objekata pravila plus 12 zajedničkih i 2 stilske provjere); njemački i talijanski paket narasli su s nekoliko pravila na 13 i 11. Registar se generira naredbom `npm run rules`.
- **Uvoz rječnika iz ZIP-a** (`.zip`, `.oxt`, `.xpi`) koji sadrži točno jedan `.aff` i jedan `.dic`, uz par datoteka; čita ga minimalni ugrađeni ZIP čitač, ništa se ne zapisuje na disk.
- Prepoznavanje jezika prošireno je na svih 27 jezika, sa skupom za procjenu na kratkim ulomcima.
- Osvježena dokumentacija: tablica u README-u generira se iz `dict/meta.json`, `docs/COMPARISON.md` je ažuriran, a na svakom prevedenom dokumentu nalazi se traka jezika (`node scripts/doc-bars.mjs`).

### Promijenjeno
- Rječnici se učitavaju lijeno, pri prvoj uporabi jezika, a u memoriji ostaju najviše četiri (LRU sa zaštitom nedavno korištenih i čvrstim ograničenjem), pa dokument na više jezika ne učitava iznova rječnike u svakom odlomku. Paket je narastao s oko 3 MB na oko 37 MB u komprimiranom obliku.
- Hunspell motor: homonimni unosi zadržavaju vlastite oznake, kombinacije prefiksa i sufiksa, cirkumfiksi, složenice u polinomnom vremenu, grčka velika slova bez tonosa, turski sufiksi s apostrofom, neobavezni makroni u latinskom, ekvivalentni pravopisi u jidišu.

### Ispravljeno
- Jezično pravilo koje predlaže zamjenu za isti raspon sada ima prednost pred općim pravopisnim upozorenjem; promjena samo veličine slova više se ne nudi kao sigurna ispravka (nikada u njemačkom, gdje velika slova razlikuju imenice).
- Pravopis se provjerava samo za riječi napisane pismom jezika odlomka; složenice s crticom prijavljuju samo nepoznate dijelove.
- Pravila: ispravljeni lažno pozitivni i lažno negativni rezultati u nekoliko zajedničkih pravila te u njemačkim i talijanskim pravilima.

### Poznate praznine
- Svi prijevodi sučelja i dokumenata su strojni i nepregledani; prednost ima engleski tekst.
- Skupove za procjenu napisao je autor; ne postoji neovisan benchmark. U većini jezika paketi pravila su mali.
- Firefox je provjeren linterom, ali nije pokretan; Safari nije testiran. Djelomični popisi riječi daju više lažnih alarma kada su uključeni.

## 0.4.1 — 2026-11-28
### Ispravljeno
- Podcrtavanja i kartica pri prelasku mišem bili su pomaknuti za unutarnji razmak polja u elementima `<input>` u Chromeu 159, koji preko `clientLeft`/`clientWidth` za polja za unos prijavljuje content box (a ne padding box). Okvir polja sada se izvodi na način koji radi s oba ponašanja. Otkriveno pokretanjem Chromium revizije na novijem pregledniku u CI-ju.
- Skup testova: subpikselno (LCD) zaglađivanje teksta ostavljalo je crvenkaste rubove koje su pikselne provjere brojale kao podcrtavanja na CI izvršitelju; revizija ga sada isključuje i ponovno je blokirajuća u CI-ju. Snimke zaslona neuspjeha i geometrijska dijagnostika se čuvaju.

## 0.4.0 — 2026-11-27
### Dodano
- Sučelje, README i prezentacijska stranica na **25 jezika**: 8 osnovnih plus jezici nacionalnih manjina u Rumunjskoj (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). 17 novih su strojni prijevodi koje još nisu pregledali izvorni govornici (najniža pouzdanost: rue, rmy, crh, yi; umjerena: hy, sq). Metapodaci trgovine (`_locales`) samo za lokale koje trgovine preglednika prihvaćaju. Jidiš je postavljen zdesna nalijevo.
- Pristup tipkovnicom: `Alt+Shift+Space` otvara prijedloge na kursoru, `Alt+Shift+M` otvara izbornik polja; zamka fokusa, Esc, vraćanje fokusa, lokalizirane ARIA oznake.
- `npm run eval`: preciznost/odziv/F1 po jeziku i po pravilu na označenom skupu koji je napisao autor (nije neovisan), lažni alarmi na 1000 riječi na ispravnim korpusima koje je napisao autor, stopa prepoznavanja jezika.
- Prezentacijska stranica sada se sastavlja iz `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); nizovi sučelja nalaze se u `extension/i18n/*.js`.

### Ispravljeno (drugi suprotstavljeni audit)
- Motor: kvadratno vrijeme na ulazima od 1 MB (dijeljenje na rečenice, provjera oko riječi, RO_SA): s više od 120 s na manje od 4 s; čvrst vremenski proračun.
- Hunspell: beskonačna petlja na `REP ^`/`$`, eksponencijalne složenice, spori francuski prijedlozi (~1,2 s na ~0,2 s); oštećeni rječnici, rječnici s BOM/CRLF/UTF-16 ili u zastarjelim kodiranjima učitavaju se uz upozorenja umjesto s iznimkom.
- Pravila: lažno pozitivni/negativni rezultati u EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; vlastita imena i strani citati više ne izazivaju pravopisne alarme; tri neidempotentna slučaja `fixAll`.
- Prepoznavanje jezika na kratkim ulomcima (3–50 riječi): sa 76,9 % na 97,5 % na autorovu skupu.
- Predmemorija: kolizije potpisa, zastarjeli rezultati nakon poništenja, trovanje neispravnim rječnikom; opcije se sanitiziraju; nesigurna (ReDoS) korisnička pravila odbacuju se u motoru i u proširenju uz lokaliziranu poruku.
- Proširenje: sučelje nevidljivo ispod modalnog `<dialog>`/popovera/cijelog zaslona (sada je u gornjem sloju); podcrtavanja koja nedostaju uz strogi CSP; pogrešna geometrija pri CSS transformacijama, zumiranju, okomitom tekstu, RTL-u i odrezanim spremnicima za pomicanje; zaštićeni su IME unos, izvorno poništavanje i odabir; obrađen je uspavani/osiroćeni service worker (ponovni pokušaj, značka „veza prekinuta”).
- Privatnost: polje za lozinku prebačeno na tekst („prikaži lozinku”) ostaje izuzeto; otkrivanje osjetljivih polja koristi `type`/`autocomplete`/`inputmode` umjesto širokog regularnog izraza po imenu; mrežni dnevnik pokazuje 0 vanjskih zahtjeva od proširenja.
- Pristupačnost: paleta s AA kontrastom, ispravci za forced-colors, stanje „Provjera…”.

### Poznate praznine
- Poruke motora (objašnjenja pravila) lokalizirane su samo na jeziku provjeravanog teksta/engleskom, a ne na 25 jezika sučelja.
- Skupove za procjenu napisao je autor; ne postoji neovisan benchmark. Nema provjere pravopisa za mađarski ni druge manjinske jezike: prijevod sučelja ne dodaje rječnik.
- Firefox je provjeren linterom, ali nije pokretan; Safari nije testiran. Rotirani contenteditable nema podcrtavanja; sitni iframeovi režu karticu.

## 0.3.0 — 2026-11-18
- Suprotstavljeni audit motora, pravila i proširenja.
- Dodan `docs/COMPARISON.md`: suprotstavljena usporedba s alternativama, s izvorima (neprovjerene činjenice su označene).
- Sučelje je dostupno na 8 jezika: ro, en, fr, it, es, pt, de, hu.
- Dokumentacija na 8 jezika (README.md plus README.ro/fr/it/es/pt/de/hu.md); README sada točno navodi da ro, en, fr, es i pt imaju posebne pakete pravila, a de i it minimalne.
- Mađarski: samo sučelje, još bez provjere pravopisa i pravila (otvoreno navedeno u dokumentaciji).
- Dodana prezentacijska stranica.
- Redak o licenciji ažuriran na „Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)”.

### Ispravljeno
- Motor: kvadratni tokenizator na dugim nizovima (4,7 s -> 47 ms), katastrofalno vraćanje unatrag u SENTENCE_CAPITAL i RO_VIRGULA_DAR, O(n^2) rješavanje preklapanja, ograničenje broja podudaranja po odlomku, binarno pretraživanje u zaštićenim rasponima.
- Motor: predmemorija rezultata sada je vezana uz cijeli osobni rječnik.
- Proširenje: oštećene spremljene postavke se sanitiziraju; nesigurna/ReDoS korisnička regex pravila se odbacuju; uvoz rječnika podnosi nepoznata kodiranja (cp1250 itd.).
- Sučelje: dodani talijanski, portugalski, njemački i mađarski (8 jezika), lokalizirani naziv/opis proširenja (_locales).
- Poznate praznine: navigacija samo tipkovnicom po kartici/ploči, IME, repozicioniranje u ugniježđenim pomicanjima, nekoliko aria nizova još nije lokalizirano; mađarski još nema provjeru pravopisa.

## 0.2.0 — 2026-11-18
- ro: 11 novih pravila (klitici, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y”, vokativ, složenice).
- pt: pravila; de i it: paketi pravila (rječnik uvozi korisnik).
- Cilj izgradnje za Safari (netestiran) i macOS radni tijek.

## 0.1.0 — 2026-11-18
- Clean-room motor: vlastiti Hunspell parser, prijedlozi, prepoznavanje jezika po odlomku.
- Jezici: ro, en (US/GB), fr, es, pt (pravopis); posebna pravila za ro, en, fr, es.
- Obnova dijakritika (ro/fr/es/pt) i „Ispravi sve”.
- MV3 proširenje: textarea, input, contenteditable; skočni prozor, postavke, Tekstualni studio.
- Osobni rječnik, vlastita pravila (regex), uvoz Hunspell rječnika, neobavezno lokalno preoblikovanje.
