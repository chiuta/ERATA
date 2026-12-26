# ERATA — senreta korektilo por la retumilo

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · **Esperanto** · [Latina](README.la.md)

Versio: 0.5.2 · Laste ĝisdatigita: la 26-an de decembro 2026

ERATA estas retumila etendaĵo, kiu kontrolas literumadon, gramatikon, interpunkcion kaj tipografion **tute en via aparato**. Ne estas konto, servilo aŭ telemetrio: via teksto neniam forlasas vian komputilon. Ĝi estas verkita laŭ la metodo clean-room (vidu [CLEANROOM.md](CLEANROOM.md)) kaj eldonita sub la permesilo Apache-2.0.

## Funkcioj
- Funkcias en kampoj `textarea`, `input` kaj `contenteditable`, inkluzive de riĉtekstaj redaktiloj. La substrekoj estas desegnataj en aparta tavolo kaj **neniam ŝanĝas la DOM-on de la paĝo**.
- **Lingvodetekto por ĉiu alineo aparte**, tiel ke fremdlingvaj pecoj ne kaŭzas falsajn alarmojn.
- **Profunda subteno de la rumana:** ș/ț kun suba komo anstataŭ cedilo, “să/sa”, “într-un”, “între 5 și 10”, komoj antaŭ “dar/însă”, monatnomoj minuskle, pleonasmoj, klitikoj kaj pli.
- **Restarigo de diakritaj signoj** (ro, fr, es, pt), aplikata nur tie, kie la korekto estas unusenca.
- Alireblaj markoj: la erartipoj malsamas laŭ la formo de la linio (onda, kontinua, streketa, punkta), ne nur laŭ la koloro.
- Persona vortaro, propraj regex-reguloj, ŝaltilo por ĉiu retejo, importo/eksporto de la agordoj, importo de iu ajn Hunspell-vortaro.
- Paĝo Tekstostudio, “Korekti ĉion”, legebleca poentaro, du stilkontroloj (tre longaj frazoj, proksimaj ripetoj).
- Laŭvola reverkado per **loka** modelo (OpenAI-kongrua finpunkto nur ĉe `localhost`), defaŭlte malŝaltita.
- Interfaco en 27 lingvoj: la 8 bazaj (ro, en, fr, it, es, pt, de, hu), la lingvoj de la naciaj malplimultoj de Rumanio kaj, novaĵo en 0.5.0, Esperanto kaj la latina. La lingvo de la interfaco estas sendependa de la kontrolata lingvo.

Fulmoklavoj: `Alt+Shift+F` korektas ĉion en la aktiva kampo, `Alt+Shift+E` ŝaltas aŭ malŝaltas ERATA-n en la nuna retejo. Klavaro: Alt+Shift+Space sugestoj · Alt+Shift+M menuo · Esc fermi.

## Ĉiuj opcioj kaj funkcioj
Ĉio, kion eblas agordi aŭ uzi, en unu loko.

- **Kontrolaj kategorioj.** Ortografio, gramatiko, interpunkcio, tipografio kaj stilo ĉiu estas aparte ŝalteblaj aŭ malŝalteblaj.
- **Lingvoj.** Aŭtomata detekto laŭ alineo, aŭ trudita lingvo por kampo (menuo de la kampo, Teksta studio); implicita lingvo; angla varianto: US + GB, nur US aŭ nur GB.
- **Interfaco.** 27 interfacaj lingvoj, sendependaj de la kontrolata lingvo; dekstren-maldekstra aranĝo por la jida.
- **Stilaj konsiloj.** Sojlo por «longa frazo» (15–120 vortoj, implicite 40) kaj avertoj pri proksimaj ripetoj.
- **Persona vortaro kaj ignoro.** Aldoni vorton, ignori unu avertan trafon, malŝalti regulon (re-ŝalti ĝin en la agordoj), malŝalti ERATA en retejo; ĝenerala ŝaltilo.
- **Propraj reguloj.** Viaj propraj regex-reguloj kun ŝablono, anstataŭaĵo, mesaĝo kaj lingvo; nesekuraj aŭ tro kompleksaj ŝablonoj estas rifuzataj.
- **Vortaroj.** Stato de la vortaro de ĉiu el la 27 lingvoj; importi Hunspell-vortaron (.aff + .dic aŭ ZIP/.oxt/.xpi) kaj poste forigi ĝin; laŭvola literumado per partaj vortlistoj.
- **Korekti ĉion kaj diakritaĵoj.** «Korekti ĉion», restarigo de diakritaĵoj (ro, fr, es, pt) kaj la paĝo Teksta studio kun kopia butono.
- **Loka reverkado.** Implicite malŝaltita: nomo de la modelo kaj finpunkto nur sur localhost; la retumilo petas permeson.
- **En la kampo.** Insigno en la kampo ŝaltita aŭ ne; kaŝi la enkonstruitan literumilon de la retumilo; kampoj markitaj `data-erata="off"` estas preterlasataj.
- **Rezerva kopio.** Eksporti kaj importi ĉiujn agordojn kiel JSON-dosieron.
- **Klavkombinoj.** Alt+Shift+F korekti ĉion · Alt+Shift+E ŝalti/malŝalti en ĉi tiu retejo · Alt+Shift+Spaco proponoj · Alt+Shift+M menuo · Esc fermi.
- **Alirebleco.** Markoj diferencas per la formo de la linio; la interfaco sekvas la malhelan etoson, altan kontraston, trudajn kolorojn kaj redukton de movo de la sistemo; uzebla per klavaro; korektoj estas anoncataj al ekranlegiloj.

## Subtenataj lingvoj — kio vere ekzistas
Ekde 0.5.0 ĉiu el la 27 lingvoj havas enigitan vortaron, sed kvalito, aĝo kaj permesilo tre malsamas. La tabelo estas generita el `dict/meta.json` (fonto de vero, kune kun `dict/LICENSES.md`); „Reguloj“ kalkulas la lingvospecifajn regul-objektojn.

| Lingvo | Ortografio | Versio de la vortaro | Dato ĉe la fonto | Uzata permesilo | Kvalito | Reguloj |
|---|---|---|---|---|---|---|
| English (en) | enigita | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | plena | 5 |
| Română (ro) | enigita | 3.3.10 | 2026-07-27 | MPL-1.1 | plena | 18 |
| Français (fr) | enigita | 7.7 | 2026-07-04 | MPL-2.0 | plena | 5 |
| Italiano (it) | enigita | 5.1.1 | 2022-11-11 | GPL-3.0 | plena | 11 |
| Español (es) | enigita | 2.9 | 2025-02-13 | MPL-1.1 | plena | 3 |
| Português (pt) | enigita | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | plena | 2 |
| Deutsch (de) | enigita | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | plena | 13 |
| Magyar (hu) | enigita | 1.9 | 2025-12-16 | MPL-2.0 | plena | 12 |
| Українська (uk) | enigita | 6.7.5 | 2026-02-25 | MPL-1.1 | plena | 15 |
| Türkçe (tr) | enigita | 1.1.1 | 2023-12-30 | MPL-2.0 | plena | 13 |
| Qırımtatarca (crh) | enigita, implicite malŝaltita | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | vortlisto | 6 |
| Русский (ru) | enigita | 1.0.9 | 2026-08-19 | MPL-2.0 | plena | 15 |
| Српски (sr) | enigita | 2019-04 | 2019-04-20 | MPL-2.0 | plena | 13 |
| Slovenčina (sk) | enigita | 2.4.8 | 2024-09-13 | MPL-1.1 | plena | 11 |
| Български (bg) | enigita | 4.x | 2018-06-29 | GPL-2.0 | plena | 14 |
| Hrvatski (hr) | enigita | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | plena | 12 |
| Ελληνικά (el) | enigita | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | plena | 12 |
| ייִדיש (yi) | enigita | 9f537e5 | 2017-05-11 | GPL-3.0 | plena | 6 |
| Čeština (cs) | enigita | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | plena | 13 |
| Polski (pl) | enigita | 20260511 | 2026-06-10 | MPL-1.1 | plena | 11 |
| Հայերեն (hy) | enigita | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | plena | 13 |
| Русиньскый (rue) | enigita, implicite malŝaltita | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | vortlisto | 6 |
| Shqip (sq) | enigita | 1.26.11 | 2026-11-06 | GPL-3.0 | plena | 9 |
| Македонски (mk) | enigita | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | plena | 10 |
| Romani (rmy) | enigita, implicite malŝaltita | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | vortlisto | 5 |
| Esperanto (eo) | enigita | 2021-04 | 2021-04-11 | GPL-2.0 | plena | 11 |
| Latina (la) | enigita | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | plena | 5 |

- **Kvalito.** *Plena* estas vera Hunspell-vortaro. *Vortlisto* (crh, rmy, rue) estas parta listo, kiun ĉi tiu projekto konstruis el liberaj fontoj: ĝi kovras ĉirkaŭ 92–94 % de teksto el la sama fako, sed nur 44–67 % de teknika teksto. Ortografio por tiuj tri estas **implicite malŝaltita**; se vi ŝaltas ĝin en la opcioj, ĝi montras nur diskretajn sugestojn, kun pli da falsaj alarmoj.
- **Permesiloj.** La vortaroj estas datumoj de triaj partioj sub siaj propraj permesiloj, ne sub Apache-2.0. Pluraj estas nur GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) kaj estas liveritaj sub GPL, neŝanĝitaj krom konverto al UTF-8; kie la aŭtoroj proponas plurajn permesilojn, la kolumno montras tiun, sub kiu ERATA redistribuas ilin. Detaloj: [dict/LICENSES.md](dict/LICENSES.md). Pri hr, la fonta dosiero diras nur «LGPL/SISSL», do la versio de LGPL (2.1) ne estas tie specifita.
- **Reguloj.** Ĉiu lingvo ricevas ankaŭ 12 komunajn regulojn kaj 2 stilkontrolojn. La nombroj kalkulas regul-objektojn (multaj kunigas plurajn ŝablonojn) kaj nenion diras pri korekteco; la rumana estas la plej profunda, dum en, es, pt, fr, la kaj rmy havas nur kelkajn.
- Ĉiu alia Hunspell-vortaro povas esti importita kiel paro `.aff` + `.dic` aŭ kiel ZIP/`.oxt`/`.xpi`-pako kun unu paro; la lingvodetektilo konas nur la 27 lingvojn supre. Plejmulte kvar vortaroj restas en memoro (LRU); la pakita pako grandas ĉirkaŭ 37 MB.

## Tradukoj
La interfaco, ĉi tiu README kaj la prezenta paĝo ekzistas en 27 lingvoj. Ok el ili (ro, en, fr, it, es, pt, de, hu) estas la bazaj lingvoj de la projekto; dek sep aldoniĝis en 0.4.0 kaj du (Esperanto kaj la latina) en 0.5.0. **Maŝintradukado, ankoraŭ ne reviziita de denaska parolanto. Korektoj estas bonvenaj: https://github.com/chiuta/ERATA/issues** Plej malalta fido: rusina, romaa, krimtatara, jida kaj latina; meza: armena kaj albana. La dokumentoj en `docs/l10n/` ankaŭ estas maŝintradukitaj, kaj la angla teksto superregas. Traduki la interfacon ne aldonas literumilon: vidu la tabelon supre pri tio, kio efektive estas kontrolata.

## Privateco
La tuta kontrolado okazas ene de la etendaĵo. Ne ekzistas ERATA-servilo, konto, telemetrio aŭ analitiko, kaj la etendaĵo petas neniun retan permeson. La sola escepto estas la laŭvola, defaŭlte malŝaltita loka reverkado, kiu povas sendi unu frazon al finpunkto ĉe `localhost`/`127.0.0.1`, kiun vi mem elektas. La agordoj, la persona vortaro kaj la importitaj vortaroj restas en `storage.local` kaj IndexedDB en via aparato. Kampoj por pasvorto, retpoŝto kaj karto, kaj kampoj markitaj per `data-erata="off"`, estas ignorataj. Aparte, la butono „Kontroli ĉu estas nova versio” en la ŝprucfenestro petas de `api.github.com` la liston de eldonoj, nur kiam vi premas ĝin: GitHub tiam vidas vian IP-adreson, kaj neniu via teksto estas sendata. Detaloj: [PRIVACY.md](PRIVACY.md).

## Instalado
ERATA provizore estas konstruata el la fontkodo.
```bash
npm i && npm run dicts && npm run build
```
- **Postuloj:** foliumiloj surbaze de Chromium (Chrome, Edge, Opera) en versio 120 aŭ pli nova; Firefox 142 aŭ pli nova; Safari 17 aŭ pli nova (netestita).
- **Chrome / Edge / Opera:** malfermu `chrome://extensions`, ŝaltu la programistan reĝimon (Developer mode), elektu “Load unpacked” kaj indiku `dist/chrome`.
- **Firefox:** malfermu `about:debugging`, elektu “Load Temporary Add-on” kaj indiku `dist/firefox/manifest.json`.
- **Safari (per Xcode, nur macOS):** `xcrun safari-web-extension-converter dist/safari`, poste konstruu kaj lanĉu la generitan Xcode-projekton. La Safari-versio **ne estas testita** de la aŭtoro; vidu [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA enhavas kaj derivas nenion el la kodo, la reguloj (XML/Java), la datumoj aŭ la mesaĝtekstoj de LanguageTool aŭ de iu ajn alia korektilo. La Hunspell-analizilo, la reguloj, la lingvodetektilo kaj la sugestaj algoritmoj estis verkitaj de nulo laŭ publikaj formatpriskriboj kaj ĝenerala scio pri gramatiko kaj tipografio. La inkluzivitaj vortaroj estas sendependaj Hunspell-projektoj kun propraj permesiloj ([dict/LICENSES.md](dict/LICENSES.md)). Plena metodo: [CLEANROOM.md](CLEANROOM.md).

## Komparo kun la alternativoj (mallonga kaj honesta)
Plena teksto kun fontoj kaj rezervoj: [docs/COMPARISON.md](docs/COMPARISON.md). La faktoj pri la konkurantoj estis kolektitaj el publikaj paĝoj je 2026-11-18; ĉio tie markita per *unverified* (nekontrolita) ne estas konfirmita.

- **LanguageTool, Grammarly, Microsoft Editor:** multe pli vasta gramatika kovro en la grandaj lingvoj (LanguageTool publikigas regulnombrojn je miloj por la angla, franca, germana, hispana kaj portugala), krome funkcioj por klareco kaj reverkado, Google Docs kaj poŝtelefonoj. Defaŭlte ili sendas la tekston al la nuboj de la provizantoj. ERATA ne faras tion.
- **Harper:** ankaŭ tute loka kaj tre aktiva, sed nur por la angla.
- **Denaska literumkontrolo de la retumilo:** loka en sia baza reĝimo, nur literumado, sen gramatiko.
- **Vale kaj LTeX+:** programistaj iloj por redaktiloj kaj la komandlinio, ne retumilaj etendaĵoj.
- **Kie ERATA utilas:** loka retumila etendaĵo, kiu kunigas literumadon kaj celitajn regulojn por la rumana, franca, hispana, portugala kaj angla, kun restarigo de diakritaj signoj, propraj reguloj kaj importitaj vortaroj. Por la rumana, la trovitaj fontoj sugestas, ke la establitaj produktoj estas kompare maldikaj (nur literumado en Microsoft Editor; la projektopaĝo de LanguageTool montras neniujn lastatempajn regulŝanĝojn por la rumana); tio spegulas publikajn deklarojn, ne komparan mezuradon.
- **Kie ĝi malgajnas:** ERATA havas ĉirkaŭ 270 lingvospecifajn regul-objektojn disajn tra 27 lingvoj, plus 12 komunajn regulojn kaj 2 stilkontrolojn (proksimuma, ne reviziita nombro de objektoj), kontraŭ miloj da reguloj por ĉiu granda lingvo en LanguageTool; la plimulto de la lingvoj aldonitaj ekde 0.4.0 havas 5 ĝis 15 regulojn kaj fidas ĉefe la vortaran ortografion. Ne ekzistas mezuro de precizeco/revoko sur sendependa korpuso: la taksajn arojn verkis la aŭtoro.

## Konataj limoj
- Multe malpli da gramatikaj reguloj ol ĉe longe establitaj korektiloj; neniu statistika tavolo por eraroj, kiuj mem estas ekzistantaj vortoj.
- Kontrolatas nur la unuaj 80 000 signoj de la teksto de kampo; la resto restas nekontrolita.
- Neniu Google Docs (canvas-redaktilo), neniu poŝtelefona versio, neniu integriĝo kun labortablaj programoj aŭ tekstprilaboriloj.
- La aŭtomataj retumilaj testoj ruliĝas nur en Chromium. Firefox trapasas `web-ext lint`, sed ĉi tie ne estis rulita en retumilo. Safari ne estas testita.
- La krimtatara, la rusina kaj la romaa havas nur partajn vortlistojn: ortografio estas implicite malŝaltita kaj, kiam ŝaltita, donas pli da falsaj alarmoj. La aliaj vortaroj malsamas laŭ aĝo kaj kvalito (kelkaj devenas de 2017–2019).
- La enigitaj GPL-vortaroj estas liveritaj sub siaj propraj permesiloj, ne sub Apache-2.0. La pako grandas ĉirkaŭ 37 MB pakite (ĉirkaŭ 150 MB malpakite), ĉar ĝi enhavas 30 vortarojn.
- La tradukoj de la interfaco kaj de la dokumentoj estas nereviziitaj maŝintradukoj, kaj la taksajn arojn verkis la aŭtoro, do ili ne estas sendependa mezurilo.
- Neniu sendependa revizio de alirebleco.
- La projekto estas nova (la unuaj eldonoj datiĝas de la 18-a de novembro 2026): ankoraŭ sen uzantaro kaj sen pruvita historio.

## Programado
Necesas Node.js >= 24.
```bash
npm i            # instali la dependaĵojn
npm run dicts    # kopii la Hunspell-vortarojn en dict/
npm test         # unuopaj testoj
npm run build    # kreas dist/chrome, dist/firefox, dist/safari
```
`npm run pack` krome kreas `.zip`-arkivojn.

## Kunaj vortaroj kaj la GPL

La vortaroj estas datumoj de triaj partioj sub siaj propraj permesiloj (ne Apache-2.0); pluraj estas nur sub GPL. Se vi redistribuas la pakaĵon, vi devas observi tiujn permesilojn. Plena kaj aŭtoritata klarigo (angle): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Permesilo
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Vidu [LICENSE](LICENSE). La inkluzivitaj vortaroj konservas siajn proprajn permesilojn ([dict/LICENSES.md](dict/LICENSES.md)).

## Subteno
Se ERATA utilas al vi, vi povas subteni ĝian evoluigon: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Kvalito kaj sekureco

Raportado de vundeblecoj: [SECURITY.md](SECURITY.md). Ĝisdatigoj de dependaĵoj: Dependabot. Notoj pri la stato de la testoj (angle): [README.md](README.md#quality-and-security).
