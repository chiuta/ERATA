# ERATA — korrektues pa internet për shfletuesin

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versioni: 0.5.2 · Përditësuar së fundi: 26 dhjetor 2026

ERATA është një shtesë shfletuesi që kontrollon drejtshkrimin, gramatikën, pikësimin dhe tipografinë **tërësisht në pajisjen tuaj**. Nuk ka llogari, server apo telemetri: teksti juaj nuk e lë kurrë kompjuterin tuaj. Është shkruar sipas metodës clean-room (shih [CLEANROOM.md](CLEANROOM.md)) dhe publikohet nën licencën Apache-2.0.

## Veçoritë
- Funksionon në fushat `textarea`, `input` dhe `contenteditable`, përfshirë redaktuesit me tekst të pasuruar. Nënvizimet vizatohen në një shtresë të veçantë dhe **nuk e ndryshojnë kurrë DOM-in e faqes**.
- **Zbulim i gjuhës për çdo paragraf**, kështu që pjesët në gjuhë të huaj nuk shkaktojnë alarme të rreme.
- **Mbështetje e thellë për rumanishten:** ș/ț me presje poshtë në vend të cedilës, «să/sa», «într-un», «între 5 și 10», presje para «dar/însă», emrat e muajve me shkronja të vogla, pleonazma, klitika etj.
- **Rikthim i shenjave diakritike** (ro, fr, es, pt), i aplikuar vetëm aty ku korrigjimi është i qartë.
- Shënues të qasshëm: llojet e gabimeve dallohen edhe nga forma e vijës (e valëzuar, e plotë, me viza, me pika), jo vetëm nga ngjyra.
- Fjalor personal, rregulla të veta regex, çelës për çdo sajt, importim/eksportim i cilësimeve, importim i çdo fjalori Hunspell.
- Faqja Studio e tekstit, «Korrigjo të gjitha», tregues lexueshmërie, dy kontrolle stili (fjali shumë të gjata, përsëritje të afërta).
- Rishkrim opsional përmes një modeli **lokal** (pikë fundore e përputhshme me OpenAI, vetëm në `localhost`), i çaktivizuar si parazgjedhje.
- Ndërfaqe në 27 gjuhë: 8 bazë (ro, en, fr, it, es, pt, de, hu), gjuhët e pakicave kombëtare të Rumanisë dhe, risi e 0.5.0, esperanto dhe latinishtja. Gjuha e ndërfaqes është e pavarur nga gjuha që kontrollohet.

Shkurtore: `Alt+Shift+F` korrigjon gjithçka në fushën aktive, `Alt+Shift+E` aktivizon ose çaktivizon ERATA në sajtin aktual. Tastiera: Alt+Shift+Hapësirë sugjerime · Alt+Shift+M meny · Esc mbyll.

## Të gjitha opsionet dhe funksionet
Gjithçka që mund të rregullosh ose përdorësh, në një vend.

- **Kategoritë e kontrollit.** Drejtshkrimi, gramatika, pikësimi, tipografia dhe stili mund të aktivizohen ose çaktivizohen veç e veç.
- **Gjuhët.** Zbulim automatik për çdo paragraf, ose gjuhë e detyruar për një fushë (menyja e fushës, Studio e tekstit); gjuha kryesore; varianti i anglishtes: US + GB, vetëm US ose vetëm GB.
- **Ndërfaqja.** 27 gjuhë ndërfaqeje, të pavarura nga gjuha që kontrollohet; shtrirje nga e djathta në të majtë për jidishen.
- **Këshilla stili.** Pragu për «fjali të gjatë» (15–120 fjalë, parazgjedhja 40) dhe sinjalizime për përsëritje të afërta.
- **Fjalor personal dhe shpërfillje.** Shto një fjalë, shpërfill një sinjalizim, çaktivizo një rregull (riaktivizohet te cilësimet), çaktivizo ERATA në një sajt; çelës i përgjithshëm.
- **Rregulla vetjake.** Rregullat e tua regex me model, zëvendësim, mesazh dhe gjuhë; modelet e pasigurta ose shumë të ndërlikuara refuzohen.
- **Fjalorë.** Gjendja e fjalorit për secilën nga 27 gjuhët; importo një fjalor Hunspell (.aff + .dic ose ZIP/.oxt/.xpi) dhe hiqe më vonë; drejtshkrim opsional me lista të pjesshme fjalësh.
- **Korrigjo gjithçka dhe diakritikët.** «Korrigjo gjithçka», rikthimi i diakritikëve (ro, fr, es, pt) dhe faqja Studio e tekstit me buton kopjimi.
- **Rishkrim lokal.** Si parazgjedhje çaktivizuar: emri i modelit dhe një pikë fundore vetëm në localhost; shfletuesi kërkon leje.
- **Në fushë.** Distinktiv në fushë i aktivizuar ose jo; fshehja e kontrollit të integruar të drejtshkrimit të shfletuesit; fushat e shënuara `data-erata="off"` anashkalohen.
- **Kopje rezervë.** Eksporto dhe importo të gjitha cilësimet si skedar JSON.
- **Shkurtore.** Alt+Shift+F korrigjo gjithçka · Alt+Shift+E aktivizo/çaktivizo në këtë sajt · Alt+Shift+Space sugjerime · Alt+Shift+M menu · Esc mbyll.
- **Qasshmëria.** Shenjat dallojnë nga forma e vijës; ndërfaqja ndjek temën e errët, kontrastin e lartë, ngjyrat e detyruara dhe uljen e lëvizjes të sistemit; përdoret me tastierë; korrigjimet u njoftohen lexuesve të ekranit.

## Gjuhët e mbështetura — çfarë ka realisht
Nga 0.5.0 secila nga 27 gjuhët ka fjalor të përfshirë, por cilësia, mosha dhe licenca ndryshojnë shumë. Tabela gjenerohet nga `dict/meta.json` (burimi i së vërtetës, bashkë me `dict/LICENSES.md`); „Rregullat“ numëron objektet-rregulla specifike për gjuhën.

| Gjuha | Drejtshkrimi | Versioni i fjalorit | Data në burim | Licenca e përdorur | Cilësia | Rregullat |
|---|---|---|---|---|---|---|
| English (en) | i përfshirë | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | i plotë | 5 |
| Română (ro) | i përfshirë | 3.3.10 | 2026-07-27 | MPL-1.1 | i plotë | 18 |
| Français (fr) | i përfshirë | 7.7 | 2026-07-04 | MPL-2.0 | i plotë | 5 |
| Italiano (it) | i përfshirë | 5.1.1 | 2022-11-11 | GPL-3.0 | i plotë | 11 |
| Español (es) | i përfshirë | 2.9 | 2025-02-13 | MPL-1.1 | i plotë | 3 |
| Português (pt) | i përfshirë | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | i plotë | 2 |
| Deutsch (de) | i përfshirë | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | i plotë | 13 |
| Magyar (hu) | i përfshirë | 1.9 | 2025-12-16 | MPL-2.0 | i plotë | 12 |
| Українська (uk) | i përfshirë | 6.7.5 | 2026-02-25 | MPL-1.1 | i plotë | 15 |
| Türkçe (tr) | i përfshirë | 1.1.1 | 2023-12-30 | MPL-2.0 | i plotë | 13 |
| Qırımtatarca (crh) | i përfshirë, i çaktivizuar si parazgjedhje | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | listë fjalësh | 6 |
| Русский (ru) | i përfshirë | 1.0.9 | 2026-08-19 | MPL-2.0 | i plotë | 15 |
| Српски (sr) | i përfshirë | 2019-04 | 2019-04-20 | MPL-2.0 | i plotë | 13 |
| Slovenčina (sk) | i përfshirë | 2.4.8 | 2024-09-13 | MPL-1.1 | i plotë | 11 |
| Български (bg) | i përfshirë | 4.x | 2018-06-29 | GPL-2.0 | i plotë | 14 |
| Hrvatski (hr) | i përfshirë | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | i plotë | 12 |
| Ελληνικά (el) | i përfshirë | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | i plotë | 12 |
| ייִדיש (yi) | i përfshirë | 9f537e5 | 2017-05-11 | GPL-3.0 | i plotë | 6 |
| Čeština (cs) | i përfshirë | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | i plotë | 13 |
| Polski (pl) | i përfshirë | 20260511 | 2026-06-10 | MPL-1.1 | i plotë | 11 |
| Հայերեն (hy) | i përfshirë | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | i plotë | 13 |
| Русиньскый (rue) | i përfshirë, i çaktivizuar si parazgjedhje | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | listë fjalësh | 6 |
| Shqip (sq) | i përfshirë | 1.26.11 | 2026-11-06 | GPL-3.0 | i plotë | 9 |
| Македонски (mk) | i përfshirë | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | i plotë | 10 |
| Romani (rmy) | i përfshirë, i çaktivizuar si parazgjedhje | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | listë fjalësh | 5 |
| Esperanto (eo) | i përfshirë | 2021-04 | 2021-04-11 | GPL-2.0 | i plotë | 11 |
| Latina (la) | i përfshirë | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | i plotë | 5 |

- **Cilësia.** *I plotë* është një fjalor i vërtetë Hunspell. *Listë fjalësh* (crh, rmy, rue) është një listë e pjesshme që ky projekt e ndërtoi nga burime të lira: mbulon rreth 92–94 % të tekstit nga e njëjta fushë, por vetëm 44–67 % të tekstit teknik. Drejtshkrimi për këto tri është **i çaktivizuar si parazgjedhje**; nëse e aktivizoni te opsionet, shfaq vetëm sugjerime diskrete, me më shumë alarme false.
- **Licencat.** Fjalorët janë të dhëna të palëve të treta nën licencat e tyre, jo nën Apache-2.0. Disa janë vetëm GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) dhe shpërndahen nën GPL, të pandryshuar përveç kodimit në UTF-8; kur autorët ofrojnë disa licenca, kolona tregon atë nën të cilën i rishpërndan ERATA. Detaje: [dict/LICENSES.md](dict/LICENSES.md). Për hr, skedari burimor thotë vetëm «LGPL/SISSL», pra versioni i LGPL-së (2.1) nuk është caktuar aty.
- **Rregullat.** Çdo gjuhë merr edhe 12 rregulla të përbashkëta dhe 2 kontrolle stili. Numrat numërojnë objekte-rregulla (shumë bashkojnë disa modele) dhe nuk thonë asgjë për saktësinë; rumanishtja është më e thella, ndërsa en, es, pt, fr, la dhe rmy kanë vetëm pak.
- Çdo fjalor tjetër Hunspell mund të importohet si çift `.aff` + `.dic` ose si paketë ZIP/`.oxt`/`.xpi` me një çift; zbuluesi i gjuhës njeh vetëm 27 gjuhët më sipër. Në memorie mbeten më së shumti katër fjalorë (LRU); paketa e ngjeshur është rreth 37 MB.

## Përkthime
Ndërfaqja, ky README dhe faqja e prezantimit ekzistojnë në 27 gjuhë. Tetë prej tyre (ro, en, fr, it, es, pt, de, hu) janë gjuhët bazë të projektit; shtatëmbëdhjetë u shtuan në 0.4.0 dhe dy (esperanto dhe latinishtja) në 0.5.0. **Përkthim automatik, ende i parevizionuar nga një folës amtar. Korrigjimet mirëpriten: https://github.com/chiuta/ERATA/issues** Besueshmëria më e ulët: rusinishtja, romanishtja, tatarishtja e Krimesë, jidishja dhe latinishtja; mesatare: armenishtja dhe shqipja. Dokumentet në `docs/l10n/` janë gjithashtu përkthime automatike dhe teksti anglisht ka përparësi. Përkthimi i ndërfaqes nuk shton kontroll drejtshkrimi: shihni tabelën më sipër për çfarë kontrollohet realisht.

## Privatësia
I gjithë kontrolli bëhet brenda shtesës. Nuk ka server ERATA, llogari, telemetri apo analitikë, dhe shtesa nuk kërkon leje rrjeti. I vetmi përjashtim është rishkrimi lokal opsional, i çaktivizuar si parazgjedhje, i cili mund të dërgojë një fjali te një pikë fundore në `localhost`/`127.0.0.1` që e zgjidhni ju. Cilësimet, fjalori personal dhe fjalorët e importuar mbeten në `storage.local` dhe IndexedDB në pajisjen tuaj. Fushat e fjalëkalimit, të e-mailit dhe të kartës, si dhe fushat e shënuara me `data-erata="off"`, shpërfillen. Veçmas, butoni «Kontrollo për version të ri» te dritarja popup i kërkon `api.github.com` listën e publikimeve, vetëm kur e shtypni: GitHub atëherë sheh adresën tuaj IP, dhe teksti juaj nuk dërgohet. Detaje: [PRIVACY.md](PRIVACY.md).

## Instalimi
Për momentin ERATA ndërtohet nga kodi burimor.
```bash
npm i && npm run dicts && npm run build
```
- **Kërkesat:** shfletues të bazuar në Chromium (Chrome, Edge, Opera) në versionin 120 ose më të ri; Firefox 142 ose më i ri; Safari 17 ose më i ri (i patestuar).
- **Chrome / Edge / Opera:** hapni `chrome://extensions`, aktivizoni modalitetin e zhvilluesit (Developer mode), zgjidhni «Ngarko të pambështjellë» (“Load unpacked”) dhe përzgjidhni `dist/chrome`.
- **Firefox:** hapni `about:debugging`, zgjidhni «Ngarko shtesë të përkohshme» (“Load Temporary Add-on”) dhe përzgjidhni `dist/firefox/manifest.json`.
- **Safari (përmes Xcode, vetëm macOS):** `xcrun safari-web-extension-converter dist/safari`, pastaj ndërtoni dhe nisni projektin Xcode të gjeneruar. Versioni për Safari **nuk është testuar** nga autori; shih [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA nuk përmban dhe nuk buron nga asgjë e kodit, rregullave (XML/Java), të dhënave apo teksteve të mesazheve të LanguageTool ose të ndonjë korrektuesi tjetër. Analizuesi i Hunspell, rregullat, zbuluesi i gjuhës dhe algoritmet e sugjerimeve janë shkruar nga e para, mbi bazën e përshkrimeve publike të formateve dhe të njohurive të përgjithshme për gramatikën e tipografinë. Fjalorët e përfshirë janë projekte të pavarura Hunspell me licencat e tyre ([dict/LICENSES.md](dict/LICENSES.md)). Metoda e plotë: [CLEANROOM.md](CLEANROOM.md).

## Krahasim me alternativat (i shkurtër dhe i ndershëm)
Përshkrimi i plotë me burime dhe rezerva: [docs/COMPARISON.md](docs/COMPARISON.md). Faktet për konkurrentët u mblodhën nga faqe publike më 2026-11-18; çdo gjë e shënuar atje si *e paverifikuar* nuk është konfirmuar.

- **LanguageTool, Grammarly, Microsoft Editor:** mbulim gramatikor shumë më i gjerë në gjuhët e mëdha (LanguageTool publikon numra rregullash në mijëra për anglishten, frëngjishten, gjermanishten, spanjishten dhe portugalishten), plus veçori qartësie dhe rishkrimi, Google Docs dhe celular. Si parazgjedhje ata e dërgojnë tekstin në retë e ofruesve. ERATA jo.
- **Harper:** gjithashtu plotësisht lokal dhe shumë aktiv në zhvillim, por vetëm për anglishten.
- **Kontrolli i drejtshkrimit i shfletuesit:** lokal në modalitetin bazë, vetëm drejtshkrim, pa gramatikë.
- **Vale dhe LTeX+:** vegla zhvillimi për redaktues dhe për rreshtin e komandave, jo shtesa shfletuesi.
- **Ku është e dobishme ERATA:** një shtesë lokale shfletuesi që kombinon drejtshkrimin dhe rregulla të synuara për rumanishten, frëngjishten, spanjishten, portugalishten dhe anglishten, me rikthim të shenjave diakritike, rregulla të veta dhe fjalorë të importuar. Për rumanishten, burimet e gjetura sugjerojnë se zgjidhjet ekzistuese janë relativisht të varfra (vetëm drejtshkrim te Microsoft Editor; faqja e projektit LanguageTool nuk tregon ndryshime të fundit rregullash për rumanishten); kjo pasqyron deklarata publike, jo një matje krahasuese.
- **Ku humbet:** ERATA ka rreth 270 objekte-rregulla specifike për gjuhët, të shpërndara në 27 gjuhë, plus 12 rregulla të përbashkëta dhe 2 kontrolle stili (numërim i përafërt, i paauditur objektesh), kundrejt mijëra rregullave për gjuhë të madhe në LanguageTool; shumica e gjuhëve të shtuara nga 0.4.0 kanë 5–15 rregulla dhe mbështeten kryesisht te drejtshkrimi nga fjalori. Nuk ka matje të saktësisë/mbulimit në një korpus të pavarur: bashkësitë e vlerësimit i ka shkruar autori.

## Kufizime të njohura
- Shumë më pak rregulla gramatike se korrektuesit e vendosur prej kohësh; nuk ka shtresë statistikore për gabimet me fjalë të vlefshme.
- Kontrollohen vetëm 80 000 shenjat e para të tekstit të një fushe; pjesa tjetër mbetet e pakontrolluar.
- Pa Google Docs (redaktues canvas), pa celular, pa integrim me desktopin apo me përpunuesit e tekstit.
- Testet automatike të shfletuesit ekzekutohen vetëm në Chromium. Firefox kalon `web-ext lint`, por këtu nuk është provuar në shfletues. Safari nuk është testuar.
- Tatarishtja e Krimesë, rusinishtja dhe romanishtja kanë vetëm lista fjalësh të pjesshme: drejtshkrimi është i çaktivizuar si parazgjedhje dhe, kur aktivizohet, jep më shumë alarme false. Fjalorët e tjerë ndryshojnë në moshë dhe cilësi (disa janë nga 2017–2019).
- Fjalorët GPL të përfshirë shpërndahen nën licencat e tyre, jo nën Apache-2.0. Paketa është rreth 37 MB e ngjeshur (rreth 150 MB e shpaketuar) sepse përmban 30 fjalorë.
- Përkthimet e ndërfaqes dhe të dokumenteve janë përkthime automatike të parevizionuara, dhe bashkësitë e vlerësimit i ka shkruar autori, ndaj nuk janë standard i pavarur.
- Pa auditim të pavarur të qasshmërisë.
- Projekti është i ri (versionet e para janë datuar më 18 nëntor 2026): ende pa bazë përdoruesish dhe pa histori të provuar.

## Zhvillimi
Kërkon Node.js >= 24.
```bash
npm i            # instalon varësitë
npm run dicts    # kopjon fjalorët Hunspell te dict/
npm test         # teste njësi
npm run build    # krijon dist/chrome, dist/firefox, dist/safari
```
`npm run pack` krijon përveç kësaj arkiva `.zip`.

## Fjalorët e përfshirë dhe GPL

Fjalorët janë të dhëna palësh të treta me licenca të veta (jo Apache-2.0); disa janë vetëm GPL. Nëse e rishpërndani paketën, duhet t'i respektoni këto licenca. Shpjegimi i plotë dhe përcaktues (në anglisht): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licenca
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Shih [LICENSE](LICENSE). Fjalorët e përfshirë mbajnë licencat e tyre ([dict/LICENSES.md](dict/LICENSES.md)).

## Mbështetja
Nëse ERATA ju është e dobishme, mund ta mbështetni zhvillimin e saj: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Cilësia dhe siguria

Raportimi i dobësive: [SECURITY.md](SECURITY.md). Përditësimet e varësive: Dependabot. Shënime për gjendjen e testeve (në anglisht): [README.md](README.md#quality-and-security).
