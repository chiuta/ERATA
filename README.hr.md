# ERATA — izvanmrežni korektor za preglednik

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verzija: 0.5.2 · Zadnje ažuriranje: 26. prosinca 2026.

ERATA je proširenje za preglednik koje provjerava pravopis, gramatiku, interpunkciju i tipografiju **u cijelosti na vašem uređaju**. Nema računa, poslužitelja ni telemetrije: vaš tekst nikada ne napušta vaše računalo. Proširenje je napisano metodom clean-room (pogledajte [CLEANROOM.md](CLEANROOM.md)) i objavljeno pod licencijom Apache-2.0.

## Mogućnosti
- Radi u poljima `textarea`, `input` i `contenteditable`, uključujući napredne uređivače teksta. Podcrtavanja se iscrtavaju u zasebnom sloju i **nikada ne mijenjaju DOM stranice**.
- **Prepoznavanje jezika po odlomku**, pa odlomci na stranom jeziku ne izazivaju lažne uzbune.
- **Dubinska podrška za rumunjski:** ș/ț sa zarezom ispod umjesto sa sedilom, „să/sa“, „într-un“, „între 5 și 10“, zarezi ispred „dar/însă“, mjeseci malim slovom, pleonazmi, klitike i drugo.
- **Vraćanje dijakritika** (ro, fr, es, pt), primijenjeno samo ondje gdje je ispravak nedvosmislen.
- Pristupačne oznake: vrste pogrešaka razlikuju se po obliku crte (valovita, puna, crtkana, točkasta), a ne samo po boji.
- Osobni rječnik, vlastita pravila s regularnim izrazima, prekidač po web-mjestu, uvoz i izvoz postavki, uvoz bilo kojeg Hunspell rječnika.
- Stranica Studio za tekst, „Ispravi sve“, ocjena čitljivosti, dvije provjere stila (vrlo duge rečenice, bliska ponavljanja).
- Neobavezno preoblikovanje pomoću **lokalnog** modela (krajnja točka kompatibilna s OpenAI-jem, samo na `localhost`), isključeno prema zadanim postavkama.
- Sučelje na 27 jezika: 8 temeljnih (ro, en, fr, it, es, pt, de, hu), jezici nacionalnih manjina Rumunjske i, novost u 0.5.0, esperanto i latinski. Jezik sučelja neovisan je o jeziku koji se provjerava.

Prečaci: `Alt+Shift+F` ispravlja sve u aktivnom polju, `Alt+Shift+E` uključuje ili isključuje proširenje ERATA na trenutačnom web-mjestu. Tipkovnica: Alt+Shift+Razmaknica prijedlozi · Alt+Shift+M izbornik · Esc zatvaranje.

## Sve opcije i funkcije
Sve što možete postaviti ili koristiti, na jednom mjestu.

- **Kategorije provjere.** Pravopis, gramatika, interpunkcija, tipografija i stil mogu se zasebno uključiti ili isključiti.
- **Jezici.** Automatsko prepoznavanje po odlomku ili prisilni jezik za polje (izbornik polja, Tekstualni studio); zadani jezik; inačica engleskog: US + GB, samo US ili samo GB.
- **Sučelje.** 27 jezika sučelja, neovisnih o jeziku koji se provjerava; raspored zdesna nalijevo za jidiš.
- **Savjeti o stilu.** Prag za „dugu rečenicu“ (15–120 riječi, zadano 40) i upozorenja o bliskim ponavljanjima.
- **Osobni rječnik i zanemarivanje.** Dodavanje riječi, zanemarivanje jednog upozorenja, isključivanje pravila (ponovno se uključuje u postavkama), isključivanje ERATA-e na web-mjestu; opća sklopka.
- **Vlastita pravila.** Vlastita regex pravila s uzorkom, zamjenom, porukom i jezikom; nesigurni ili previše složeni uzorci se odbijaju.
- **Rječnici.** Stanje rječnika svakog od 27 jezika; uvoz Hunspell rječnika (.aff + .dic ili ZIP/.oxt/.xpi) i kasnije uklanjanje; neobavezan pravopis s djelomičnim popisima riječi.
- **Ispravi sve i dijakritici.** „Ispravi sve“, vraćanje dijakritika (ro, fr, es, pt) i stranica Tekstualni studio s gumbom za kopiranje.
- **Lokalno prepisivanje.** Zadano isključeno: naziv modela i krajnja točka samo na localhostu; preglednik traži dopuštenje.
- **U polju.** Značka u polju uključena ili isključena; skrivanje ugrađene provjere pravopisa preglednika; polja označena s `data-erata="off"` se preskaču.
- **Sigurnosna kopija.** Izvoz i uvoz svih postavki kao JSON datoteke.
- **Prečaci.** Alt+Shift+F ispravi sve · Alt+Shift+E uključi/isključi na ovom web-mjestu · Alt+Shift+razmak prijedlozi · Alt+Shift+M izbornik · Esc zatvori.
- **Pristupačnost.** Oznake se razlikuju oblikom crte; sučelje prati tamnu temu, visoki kontrast, nametnute boje i smanjeno kretanje sustava; može se koristiti tipkovnicom; ispravci se najavljuju čitačima zaslona.

## Podržani jezici — što doista postoji
Od 0.5.0 svaki od 27 jezika ima ugrađeni rječnik, ali se kvaliteta, starost i licencija jako razlikuju. Tablica se generira iz `dict/meta.json` (izvor istine, zajedno s `dict/LICENSES.md`); „Pravila” broji objekte-pravila specifične za jezik.

| Jezik | Pravopis | Verzija rječnika | Datum u izvorniku | Korištena licencija | Kvaliteta | Pravila |
|---|---|---|---|---|---|---|
| English (en) | ugrađen | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | potpun | 5 |
| Română (ro) | ugrađen | 3.3.10 | 2026-07-27 | MPL-1.1 | potpun | 18 |
| Français (fr) | ugrađen | 7.7 | 2026-07-04 | MPL-2.0 | potpun | 5 |
| Italiano (it) | ugrađen | 5.1.1 | 2022-11-11 | GPL-3.0 | potpun | 11 |
| Español (es) | ugrađen | 2.9 | 2025-02-13 | MPL-1.1 | potpun | 3 |
| Português (pt) | ugrađen | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | potpun | 2 |
| Deutsch (de) | ugrađen | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | potpun | 13 |
| Magyar (hu) | ugrađen | 1.9 | 2025-12-16 | MPL-2.0 | potpun | 12 |
| Українська (uk) | ugrađen | 6.7.5 | 2026-02-25 | MPL-1.1 | potpun | 15 |
| Türkçe (tr) | ugrađen | 1.1.1 | 2023-12-30 | MPL-2.0 | potpun | 13 |
| Qırımtatarca (crh) | ugrađen, prema zadanim postavkama isključen | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | popis riječi | 6 |
| Русский (ru) | ugrađen | 1.0.9 | 2026-08-19 | MPL-2.0 | potpun | 15 |
| Српски (sr) | ugrađen | 2019-04 | 2019-04-20 | MPL-2.0 | potpun | 13 |
| Slovenčina (sk) | ugrađen | 2.4.8 | 2024-09-13 | MPL-1.1 | potpun | 11 |
| Български (bg) | ugrađen | 4.x | 2018-06-29 | GPL-2.0 | potpun | 14 |
| Hrvatski (hr) | ugrađen | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | potpun | 12 |
| Ελληνικά (el) | ugrađen | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | potpun | 12 |
| ייִדיש (yi) | ugrađen | 9f537e5 | 2017-05-11 | GPL-3.0 | potpun | 6 |
| Čeština (cs) | ugrađen | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | potpun | 13 |
| Polski (pl) | ugrađen | 20260511 | 2026-06-10 | MPL-1.1 | potpun | 11 |
| Հայերեն (hy) | ugrađen | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | potpun | 13 |
| Русиньскый (rue) | ugrađen, prema zadanim postavkama isključen | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | popis riječi | 6 |
| Shqip (sq) | ugrađen | 1.26.11 | 2026-11-06 | GPL-3.0 | potpun | 9 |
| Македонски (mk) | ugrađen | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | potpun | 10 |
| Romani (rmy) | ugrađen, prema zadanim postavkama isključen | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | popis riječi | 5 |
| Esperanto (eo) | ugrađen | 2021-04 | 2021-04-11 | GPL-2.0 | potpun | 11 |
| Latina (la) | ugrađen | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | potpun | 5 |

- **Kvaliteta.** *Potpun* je pravi Hunspell rječnik. *Popis riječi* (crh, rmy, rue) djelomičan je popis koji je ovaj projekt sastavio iz slobodnih izvora: pokriva oko 92–94 % teksta iz iste domene, ali samo 44–67 % tehničkog teksta. Pravopis za ova tri jezika **prema zadanim je postavkama isključen**; ako ga uključite u opcijama, prikazuje samo diskretne naznake, uz više lažnih uzbuna.
- **Licencije.** Rječnici su podaci trećih strana pod vlastitim licencijama, a ne pod Apache-2.0-om. Nekoliko ih je samo pod GPL-om (de, it, cs, bg, mk, eo, la, sq, yi, crh) i isporučuje se pod GPL-om, neizmijenjeno osim prekodiranja u UTF-8; ako autori nude više licencija, stupac prikazuje onu pod kojom ih ERATA distribuira. Pojedinosti: [dict/LICENSES.md](dict/LICENSES.md). Za hr izvorna datoteka navodi samo „LGPL/SISSL“, pa verzija LGPL-a (2.1) tamo nije određena.
- **Pravila.** Svaki jezik dobiva i 12 zajedničkih pravila i 2 provjere stila. Brojevi su objekti-pravila (mnogi objedinjuju više uzoraka) i ništa ne govore o ispravnosti; rumunjski je najdublji, a en, es, pt, fr, la i rmy imaju samo nekoliko.
- Svaki drugi Hunspell rječnik može se uvesti kao par `.aff` + `.dic` ili kao ZIP/`.oxt`/`.xpi` s jednim parom; prepoznavač jezika poznaje samo gornjih 27 jezika. U memoriji ostaju najviše četiri rječnika (LRU); zapakirani paket ima oko 37 MB.

## Prijevodi
Sučelje, ovaj README i prezentacijska stranica postoje na 27 jezika. Osam od njih (ro, en, fr, it, es, pt, de, hu) temeljni su jezici projekta; sedamnaest ih je dodano u 0.4.0, a dva (esperanto i latinski) u 0.5.0. **Strojni prijevod, još ga nije pregledao izvorni govornik. Ispravci su dobrodošli: https://github.com/chiuta/ERATA/issues** Najmanje povjerenja: rusinski, romski, krimskotatarski, jidiš i latinski; srednje: armenski i albanski. Dokumenti u `docs/l10n/` također su strojno prevedeni, a mjerodavan je engleski tekst. Prijevod sučelja ne dodaje provjeru pravopisa: što se doista provjerava, vidi u tablici iznad.

## Privatnost
Sva se provjera odvija unutar proširenja. Ne postoji ERATA poslužitelj, račun, telemetrija ni analitika, a proširenje ne traži nikakvo mrežno dopuštenje. Jedina je iznimka neobavezno preoblikovanje pomoću lokalnog modela, isključeno prema zadanim postavkama, koje može poslati jednu rečenicu na krajnju točku na `localhost`/`127.0.0.1` koju sami odaberete. Postavke, osobni rječnik i uvezeni rječnici ostaju u `storage.local` i u IndexedDB na vašem uređaju. Polja za zaporku, e-poštu i karticu te polja označena s `data-erata="off"` zanemaruju se. Odvojeno od toga, gumb „Provjeri novu verziju” u skočnom prozoru traži od `api.github.com` popis izdanja, samo kad ga pritisnete: GitHub tada vidi vašu IP adresu, a vaš se tekst ne šalje. Pojedinosti: [PRIVACY.md](PRIVACY.md).

## Instalacija
ERATA se za sada gradi iz izvornog koda.
```bash
npm i && npm run dicts && npm run build
```
- **Zahtjevi:** preglednici temeljeni na Chromiumu (Chrome, Edge, Opera) verzije 120 ili novije; Firefox 142 ili noviji; Safari 17 ili noviji (netestirano).
- **Chrome / Edge / Opera:** otvorite `chrome://extensions`, uključite „Način rada za razvojne programere“, odaberite „Učitaj raspakirano“ (Load unpacked) i izaberite `dist/chrome`.
- **Firefox:** otvorite `about:debugging`, odaberite „Učitaj privremeni dodatak“ (Load Temporary Add-on) i izaberite `dist/firefox/manifest.json`.
- **Safari (putem programa Xcode, samo macOS):** `xcrun safari-web-extension-converter dist/safari`, zatim izgradite i pokrenite generirani Xcode projekt. Autor inačicu za Safari **nije testirao**; pogledajte [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA ne sadrži i ne preuzima ništa iz koda, pravila (XML/Java), podataka ni tekstova poruka alata LanguageTool ili bilo kojeg drugog korektora. Hunspell parser, pravila, prepoznavanje jezika i algoritmi prijedloga napisani su ispočetka na temelju javnih opisa formata te općeg znanja o gramatici i tipografiji. Uključeni rječnici neovisni su Hunspell projekti s vlastitim licencijama ([dict/LICENSES.md](dict/LICENSES.md)). Cjelovita metoda: [CLEANROOM.md](CLEANROOM.md).

## Usporedba s alternativama (kratko i iskreno)
Cjelovit pregled s izvorima i napomenama: [docs/COMPARISON.md](docs/COMPARISON.md). Podaci o konkurenciji prikupljeni su s javnih stranica 2026-11-18; sve što je ondje označeno kao *neprovjereno* nije potvrđeno.

- **LanguageTool, Grammarly, Microsoft Editor:** znatno veća pokrivenost gramatike za velike jezike (LanguageTool objavljuje broj pravila reda veličine tisuća za engleski, francuski, njemački, španjolski i portugalski), uz funkcije jasnoće i preoblikovanja, Google Docs i mobilne uređaje. Prema zadanim postavkama šalju tekst u oblake svojih pružatelja usluga. ERATA ne.
- **Harper:** također posve lokalan i vrlo aktivan, ali samo za engleski.
- **Izvorna provjera pravopisa u pregledniku:** lokalna u osnovnom načinu, samo pravopis, bez gramatike.
- **Vale i LTeX+:** alati za programere, za uređivače i naredbeni redak, a ne proširenja za preglednik.
- **Gdje je ERATA korisna:** lokalno proširenje za preglednik koje spaja provjeru pravopisa i ciljana pravila za rumunjski, francuski, španjolski, portugalski i engleski, uz vraćanje dijakritika, vlastita pravila i uvezene rječnike. Za rumunjski pronađeni izvori upućuju na to da su postojeća rješenja razmjerno slaba (Microsoft Editor: samo pravopis; stranica projekta LanguageTool ne pokazuje nedavne promjene pravila za rumunjski); to odražava javne izjave, a ne mjerenje performansi (benchmark).
- **Gdje gubi:** ERATA ima oko 270 objekata-pravila specifičnih za jezike, raspoređenih na 27 jezika, plus 12 zajedničkih pravila i 2 provjere stila (gruba, neprovjerena brojka objekata), naspram tisućama pravila po velikom jeziku u LanguageToolu; većina jezika dodanih od 0.4.0 ima 5 do 15 pravila i oslanja se uglavnom na pravopis iz rječnika. Nema mjerenja preciznosti/odziva na neovisnom korpusu: skupove za procjenu napisao je autor.

## Poznata ograničenja
- Znatno manje gramatičkih pravila nego u dugo uhodanih korektora; nema statističkog sloja za pogreške stvarnih riječi.
- Provjerava se samo prvih 80 000 znakova teksta polja; ostatak ostaje neprovjeren.
- Nema Google Docs (uređivač na canvasu), nema mobilnih aplikacija, nema desktop aplikacije ni integracije s programima za obradu teksta.
- Automatizirani testovi u pregledniku izvode se samo na Chromiumu. Firefox prolazi `web-ext lint`, ali ovdje nije pokretan u pregledniku. Safari nije testiran.
- Krimskotatarski, rusinski i romski imaju samo djelomične popise riječi: pravopis je prema zadanim postavkama isključen, a kad se uključi daje više lažnih uzbuna. Ostali rječnici razlikuju se po starosti i kvaliteti (neki potječu iz 2017.–2019.).
- Ugrađeni GPL rječnici isporučuju se pod vlastitim licencijama, a ne pod licencijom Apache-2.0. Paket ima oko 37 MB zapakiran (oko 150 MB raspakiran) jer sadrži 30 rječnika.
- Prijevodi sučelja i dokumenata nepregledani su strojni prijevodi, a skupove za procjenu napisao je autor, pa nisu neovisno mjerilo.
- Nema neovisne revizije pristupačnosti.
- Projekt je nov (prva izdanja datiraju od 18. studenoga 2026.): još nema korisničke baze ni povijesti rada.

## Razvoj
Zahtijeva Node.js >= 24.
```bash
npm i            # instalira ovisnosti
npm run dicts    # kopira Hunspell rječnike u dict/
npm test         # jedinični testovi
npm run build    # stvara dist/chrome, dist/firefox, dist/safari
```
`npm run pack` dodatno stvara `.zip` arhive.

## Priloženi rječnici i GPL

Rječnici su podaci trećih strana s vlastitim licencijama (ne Apache-2.0); nekoliko ih je samo pod GPL-om. Ako dalje dijelite paket, morate poštovati te licencije. Potpuno i mjerodavno objašnjenje (na engleskom): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licencija
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Pogledajte [LICENSE](LICENSE). Uključeni rječnici zadržavaju vlastite licencije ([dict/LICENSES.md](dict/LICENSES.md)).

## Podrška
Ako vam je ERATA korisna, možete podržati njezin razvoj: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Kvaliteta i sigurnost

Prijava ranjivosti: [SECURITY.md](SECURITY.md). Ažuriranje ovisnosti: Dependabot. Napomene o stanju testova (na engleskom): [README.md](README.md#quality-and-security).
