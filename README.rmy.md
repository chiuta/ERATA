# ERATA — korektor offline vaš browser

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Romani** · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versia: 0.5.2 · Agorutni aktualizacia: 26 dekemvri 2026

ERATA si jekh extensia pe browser so kontrolisarel e ortografia, e gramatika, e punktuacia thaj e tipografia **kompletno pe tumaro aparato**. Nane konto, nane server thaj nane telemetria: tumaro tekst ni kana džal avri katar tumaro kompjuteri. Si skrisardi clean-room (dikh [CLEANROOM.md](CLEANROOM.md)) thaj si dini avri tel e licenca Apache-2.0.

## Funkcii
- Kerel buti ande kimpura `textarea`, `input` thaj `contenteditable`, vi ande rich-text editora. E sublinieri si kerde pe jekh aver strato thaj **ni kana modifikisaren o DOM andi pagina**.
- **Detektisarel e čhib pe sako paragrafo**, vašoda e paragrafura andi aver čhib ni keren falše alarme.
- **Sprijin profund vaš e rumunikani čhib:** ș/ț (virgula tele), na ş/ţ (cedila), „să/sa”, „într-un”, „între 5 și 10”, virgule anglal „dar/însă”, e čhona cikne literenca, pleonasme, klitice thaj aver.
- **Restaurare vaš diakritike** (ro, fr, es, pt), aplikisardo numaj kaj si jekh singuri korektura.
- Semne accesibile: e greshale si diferite pala forma (linija ondulata, plini, liniutata, punktata), na numaj pala o rango.
- Personalo lavustik, reguli regex personale, comutator pe sajt, import/export vaš setari, import vaš sako lavustik Hunspell.
- Pagina Studio vaš tekst, „Korektisaren sa”, skor vaš citibilitate, duj kontroli vaš stilo (fraze but lungi, repetiții paše jekh avereste).
- Rescrierea opcionala prekal jekh model **lokalo** (endpoint kompatibilo OpenAI, numaj pe `localhost`), dezaktivisardi implicit.
- Interfejso ando 27 čhiba: o 8 bazna (ro, en, fr, it, es, pt, de, hu), e čhiba e nacionale minoritetenge andar i Rumunija thaj, nevipen ando 0.5.0, esperanto thaj latinikano. I čhib e interfejsosqi nane zuralo katar i čhib savi kontrolinel pes.

Skurtaturi: `Alt+Shift+F` korektisarel sa ando kimpo aktivo, `Alt+Shift+E` aktivisarel vaj dezaktivisarel e ERATA pe kava sajt. Tastatura: Alt+Shift+Space sugestii · Alt+Shift+M menu · Esc phanden.

## Sa e opcii thaj funkcii
Sa so šaj ćhuves vaj trubuleja, ando ekh than.

- **Kategorii e kontrolako.** E ortografia, gramatika, punktuacia, tipografia thaj stilo šaj ankljen vaj phandle alavde-alave.
- **Čhiba.** Automatiko arakhiben pe sako abzac, vaj zuralo čhib vaste jekh kimpo (menu e kimposke, Studio vaš tekst); čhib sar si te na ćhines; variante e angliskone: US + GB, samo US vaj samo GB.
- **Interfejs.** 27 čhiba ando interfejs, bi te del pes pe čhib kaj kontrolil pes; yidišoske o diklipen si katar e čači rig ando kher rig.
- **Išaretura e stilosko.** Prago vaste „lungo ramomos“ (15–120 alava, sar si te na ćhines 40) thaj išaretura vaste pašutne irandipa.
- **Personalno alavari thaj bi dikhipnaste.** Thol jekh alav, na dikhel jekh išaret, phandel jekh sundaipe (kerel les palpale ande e postavke), phandel e ERATA pe jekh sajt; jekh generalo ankljipaskero buton.
- **Korkore sundaipa.** Korkore regex sundaipa e modelosa, e ćhibaripnasa, e xabernasa thaj e čhibasa; e bišukar vaj but phare modelurja na len pes.
- **Alavare.** Sar si o alavari vaste sako jekh andar e 27 čhiba; importil jekh Hunspell alavari (.aff + .dic vaj ZIP/.oxt/.xpi) thaj pale kheravel les avri; opcionalno ortografia e fragmentoske listenca alavenge.
- **Korektisar sa thaj diakritike.** „Korektisar sa“, irandipe e diakritikengo (ro, fr, es, pt) thaj e pagina Studio vaš tekst e butonosa vaste kopiribe.
- **Lokalo palelekhipe.** Sar si te na ćhines si phandlo: o anav e modeloskero thaj jekh endpoint samo pe localhost; o browseri mangel permisia.
- **Ando kimpo.** O bedž ando kimpo ankljol vaj phandlol; garavel e browserosko ortografiako korektori; e kimpa e `data-erata="off"` na dikhen pes.
- **Rezervno kopia.** Eksportil thaj importil sa e postavke sar JSON file.
- **Skurtaturi.** Alt+Shift+F korektisar sa · Alt+Shift+E ankljol/phandlol pe kava sajt · Alt+Shift+Space sugestii · Alt+Shift+M menu · Esc phanden.
- **Pristupačnost.** E išarea si alag pe forma e linijakiri; o interfejs džal pale e sistemosko kalo tema, zuralo kontrasto, zorale ranga thaj tikneder animacia; šaj kerel pes e tastaturasa; e korektura phenen pes e ekranoskere čitačenge.

## Čhiba suportisarde — so si čačes kote
Katar o 0.5.0 sako jekh andar e 27 čhiba si leske rečniko andre, ali o kvaliteto, o phurimos thaj i licenca fal but diferentne. I tabela kerdol katar o `dict/meta.json` (o izvori e čačimasqo, thaj o `dict/LICENSES.md`); „Pravile” ginavel e pravilengere objektura e čhibaqe.

| Čhib | Ortografija | Verzija e rečnikosqi | Data ando izvori | Licenca save šaj hasnil | Kvaliteto | Pravile |
|---|---|---|---|---|---|---|
| English (en) | andre | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | sa | 5 |
| Română (ro) | andre | 3.3.10 | 2026-07-27 | MPL-1.1 | sa | 18 |
| Français (fr) | andre | 7.7 | 2026-07-04 | MPL-2.0 | sa | 5 |
| Italiano (it) | andre | 5.1.1 | 2022-11-11 | GPL-3.0 | sa | 11 |
| Español (es) | andre | 2.9 | 2025-02-13 | MPL-1.1 | sa | 3 |
| Português (pt) | andre | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | sa | 2 |
| Deutsch (de) | andre | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | sa | 13 |
| Magyar (hu) | andre | 1.9 | 2025-12-16 | MPL-2.0 | sa | 12 |
| Українська (uk) | andre | 6.7.5 | 2026-02-25 | MPL-1.1 | sa | 15 |
| Türkçe (tr) | andre | 1.1.1 | 2023-12-30 | MPL-2.0 | sa | 13 |
| Qırımtatarca (crh) | andre, mek naj ažutisardo | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | lista alavengi | 6 |
| Русский (ru) | andre | 1.0.9 | 2026-08-19 | MPL-2.0 | sa | 15 |
| Српски (sr) | andre | 2019-04 | 2019-04-20 | MPL-2.0 | sa | 13 |
| Slovenčina (sk) | andre | 2.4.8 | 2024-09-13 | MPL-1.1 | sa | 11 |
| Български (bg) | andre | 4.x | 2018-06-29 | GPL-2.0 | sa | 14 |
| Hrvatski (hr) | andre | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | sa | 12 |
| Ελληνικά (el) | andre | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | sa | 12 |
| ייִדיש (yi) | andre | 9f537e5 | 2017-05-11 | GPL-3.0 | sa | 6 |
| Čeština (cs) | andre | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | sa | 13 |
| Polski (pl) | andre | 20260511 | 2026-06-10 | MPL-1.1 | sa | 11 |
| Հայերեն (hy) | andre | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | sa | 13 |
| Русиньскый (rue) | andre, mek naj ažutisardo | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | lista alavengi | 6 |
| Shqip (sq) | andre | 1.26.11 | 2026-11-06 | GPL-3.0 | sa | 9 |
| Македонски (mk) | andre | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | sa | 10 |
| Romani (rmy) | andre, mek naj ažutisardo | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | lista alavengi | 5 |
| Esperanto (eo) | andre | 2021-04 | 2021-04-11 | GPL-2.0 | sa | 11 |
| Latina (la) | andre | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | sa | 5 |

- **Kvaliteto.** *Sa* si čačipnasqo Hunspell rečniko. *Lista alavengi* (crh, rmy, rue) si dujto-kotor lista save kerda kado projekto katar slobodna izvora: khuvel cca 92–94 % andar o lekhipen andar o isto than, ali samo 44–67 % andar o tehnikano lekhipen. I ortografija anda kala trin si **mek naj ažutisardi**; te ažutisares la ande opcije, sikavel samo cikne sugestije, thaj but fal alarme.
- **Licence.** E rečnikura si datura e trito rigako save si len peskre licence, na Apache-2.0. Nesave si samo GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) thaj bičhalde si tel GPL, bi te ašaren, ča ko UTF-8 kerdi tumačin; kaj e autora den buteder licence, i kolona sikavel kodo tel savo o ERATA lengo prastavel. Detalji: [dict/LICENSES.md](dict/LICENSES.md). Vasto hr, o fajlo andar o kherutno vorbil tela „LGPL/SISSL“, te sa i verzia LGPL (2.1) na si ke-lo dino.
- **Pravile.** Sako čhib lel vi 12 maškarutne pravile thaj 2 kontrole e stilosqe. E numere ginavena pravilengere objektura (but jekhetaninen buteder šablonura) thaj ni phenen ništo pal o čačipen; o rumunikano si o maj dubo, a en, es, pt, fr, la thaj rmy si len samo nesave.
- Sako aver Hunspell rečniko šaj importil pes sar jekh perechi `.aff` + `.dic` vaj sar ZIP/`.oxt`/`.xpi` paketo jekhe perechiha; o prepoznavači e čhibako džanel samo e 27 čhiba opral. Ando memorija ačhen maksimum štar rečnikura (LRU); o phandlo paketo si cca 37 MB.

## Traducii
O interfejso, kado README thaj i prezentaciji fačiji si ande 27 čhiba. Oxto andar lende (ro, en, fr, it, es, pt, de, hu) si e bazna čhiba e projektosqe; deshuefta sas zumavde ando 0.4.0 thaj duj (esperanto thaj latinikano) ando 0.5.0. **Mašinsko prevod, mek na dikhlo lo manuš savo vakerel kadi čhib sar dej-čhib. Korekture si mirile: https://github.com/chiuta/ERATA/issues** Maj tikni pouzdanost: rusinikano, romani, krimtatarikano, jidiš thaj latinikano; maškarutni: armenikano thaj albanikano. E dokumenturi ande `docs/l10n/` si vi on mašinsko prevod, thaj o engleziko lekhipen si o glavno. O prevod e interfejsosqo na del ortografiko kontrolo: dikh i tabela opral te dikhes so čačes kontrolinel pes.

## Konfidencialitate
Sa e kontrola kerel pes andi extensia. Nane server ERATA, nane konto, nane telemetria vaj analitika, thaj e extensia ni mangel ni jekh permisia vaš e reca. Excepcia singuri si e rescrierea lokala opcionala, dezaktivisardi implicit, so šaj bičhalel jekh fraza ko jekh endpoint pe `localhost`/`127.0.0.1` so tumen alosaren. E setari, o personalo lavustik thaj e lavustika importisarde ačhen ande `storage.local` thaj IndexedDB pe tumaro aparato. E kimpura vaš parola, e-mail thaj karta, thaj e kimpura markisarde `data-erata="off"`, si ignorime. Alosaren, o butono „Rode nevi versija” ando popup manglel katar `api.github.com` i lista le versiengi, numa kana apasaren les: atunči GitHub dikhel tumari IP adresa, thaj tumaro tekst ni bičhalel pes. Detalii: [PRIVACY.md](PRIVACY.md).

## Instalacia
Dži akana, ERATA si kerdi katar o kod sursa.
```bash
npm i && npm run dicts && npm run build
```
- **Trubuimata:** browserija pe baza Chromium (Chrome, Edge, Opera) verzia 120 vaj maj nevi; Firefox 142 vaj maj nevo; Safari 17 vaj maj nevo (na probuime).
- **Chrome / Edge / Opera:** phraven `chrome://extensions`, aktivisaren „Developer mode”, alosaren „Load unpacked” thaj alosaren `dist/chrome`.
- **Firefox:** phraven `about:debugging`, alosaren „Load Temporary Add-on” thaj alosaren `dist/firefox/manifest.json`.
- **Safari (prekal Xcode, numaj macOS):** `xcrun safari-web-extension-converter dist/safari`, pala kodo kompilisaren thaj rulisaren o proiekto Xcode generato. E versia vaš Safari **nane testisardi** katar o autoro; dikh [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA ni inkerel thaj ni lel khanči katar o kod, e reguli (XML/Java), e date vaj e texturi de mesaje katar LanguageTool vaj katar aver korektor. O parser Hunspell, e reguli, o detektor e čhib thaj e algoritmura vaš e sugestii si kerde katar o zero, pala deskripcii publice vaš e formate thaj pala o prindžaripe generalo vaš gramatika thaj tipografia. E lavustika inkludisarde si proiekte Hunspell independente, kaj si lenge korkore licence ([dict/LICENSES.md](dict/LICENSES.md)). Metoda kompleta: [CLEANROOM.md](CLEANROOM.md).

## Komparacia le alternativenca (cikni thaj čačuni)
Rapoarto komplet le surse thaj e rezerve: [docs/COMPARISON.md](docs/COMPARISON.md). E fapte vaš e konkurenca sas kolektisarde katar pagini publice pe 2026-11-18; so si markisardo kote *neverifikisardo* nane konfirmisardo.

- **LanguageTool, Grammarly, Microsoft Editor:** but maj bari acoperire gramatikali ande e čhiba bare (LanguageTool publikisarel mii reguli vaš e anglikani, fransuzikani, germanikani, spanjolikani thaj portugalikani čhib), plus funkcii vaš claritate thaj rescriere, Google Docs thaj mobilo. On bičhalen o tekst ande cloud-uri le firmengere implicit. ERATA ni kerel kava.
- **Harper:** vi kompletno lokalo thaj but aktivo, numaj vaš e anglikani čhib.
- **Native browser spellcheck:** lokalo ando režim bazico, numaj ortografia, bi gramatika.
- **Vale thaj LTeX+:** instrumente vaš dezvoltatori, vaš editora thaj linija de komanda, na extensii pe browser.
- **Kaj si ERATA utilo:** jekh extensia lokali pe browser so kombinisarel ortografia thaj reguli specifice vaš e rumunikani, fransuzikani, spanjolikani, portugalikani thaj anglikani čhib, le restaurare vaš diakritike, reguli personale thaj lavustika importisarde. Vaš e rumunikani čhib, e surse arakhle sugerisaren kaj e produkte etablisarde si relativ slabe (numaj ortografia ande Microsoft Editor; i pagina le projektosqi LanguageTool na sikavel nevi paruvimata le regulenqe vaš e rumunikani); kava reflektisarel e deklaracii publice, na jekh benchmark.
- **Kaj si maj nasul:** o ERATA si le cca 270 pravilengere objektura e čhibenge, ande 27 čhiba, vi 12 maškarutne pravile thaj 2 kontrole e stilosqe (jekh cikno, na auditirimo ginavipen e objekturengo), a o LanguageTool si les mije pravile pe sako bari čhib; but čhiba save si zumavde katar o 0.4.0 si len 5–15 pravile thaj ačhen majbut pe ortografija andar o rečniko. Naj mereipen e prečizijakoro/pokrivipnaskoro pe nezavisno korpus: e setura e procenakere ramosarda o autori.

## Limiti prindžarde
- But maj cikne reguli gramatikale sar e korektora phure thaj etablisarde; nane strato statistiko vaš e greshale ande lava reale.
- Kontrolisaren numaj e anglune 80 000 znakurja andar o tekst le kimposko; o aver ačhol bi te kontrolisarel.
- Nane Google Docs (jekh editor pe canvas), nane mobilo, nane integrare pe desktop vaj ande procesora de tekst.
- E teste automate ande browser rulisaren numaj pe Chromium. Firefox si lačho ande `web-ext lint`, numaj kathe nane rulisardo ande browser. Safari nane testisardo.
- O krimtatarikano, o rusinikano thaj o romani si len samo dujto-kotor listi alavengi: i ortografija si mek naj ažutisardi thaj, kana ažutisardol, del buteder falša alarme. E avre rečnikura si diferentne pe phurimos thaj kvaliteto (nesave si katar o 2017–2019).
- E GPL rečnikura andre si bičhalde tel peskre licence, na Apache-2.0. O paketo si cca 37 MB phandlo (cca 150 MB putardo) kaj si les 30 rečnikura.
- E prevodura e interfejsosqe thaj e dokumenturengere si mašinska prevodura bi te dikhen len, thaj e setura e procenakere ramosarda o autori, ando kado si na nezavisno merilo.
- Nane audit independento vaš accesibilitate.
- O proiekto si nevo (e jekhte versii si katar 18 noemvri 2026): dži akana nane bazo de utilizatori thaj nane istorik.

## Dezvoltare
Mangel Node.js >= 24.
```bash
npm i            # install dependencies
npm run dicts    # copy the Hunspell dictionaries into dict/
npm test         # unit tests
npm run build    # produces dist/chrome, dist/firefox, dist/safari
```
`npm run pack` kerel vi arhive `.zip`.

## Vorbare andre thaj GPL

Le vorbare si date kaver manuśenqe, peske licencienca (na Apache-2.0); variso lendar si numa tela GPL. Te dês o pakéto majdur, trubul te respektuis kodola licencie. O pherdo thaj o sherutno sikavipe (anglikanes): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licenca
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Dikh [LICENSE](LICENSE). E lavustika inkludisarde inkeren e lengere korkore licence ([dict/LICENSES.md](dict/LICENSES.md)).

## Sprijin
Te si ERATA utilo tumenge, šaj sprijinisaren o dezvoltaripe: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Kvaliteta thaj arakhipe

Phen le slabimata: [SECURITY.md](SECURITY.md). Nevimata le dependencienqe: Dependabot. Note pal le testurǎ (anglikanes): [README.md](README.md#quality-and-security).
