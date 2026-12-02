# ERATA 0.5 kontraŭ la alternativoj: kontraŭula komparo

[English](../../COMPARISON.md) · [Română](../ro/COMPARISON.md) · [Français](../fr/COMPARISON.md) · [Italiano](../it/COMPARISON.md) · [Español](../es/COMPARISON.md) · [Português](../pt/COMPARISON.md) · [Deutsch](../de/COMPARISON.md) · [Magyar](../hu/COMPARISON.md) · [Українська](../uk/COMPARISON.md) · [Türkçe](../tr/COMPARISON.md) · [Qırımtatarca](../crh/COMPARISON.md) · [Русский](../ru/COMPARISON.md) · [Српски](../sr/COMPARISON.md) · [Slovenčina](../sk/COMPARISON.md) · [Български](../bg/COMPARISON.md) · [Hrvatski](../hr/COMPARISON.md) · [Ελληνικά](../el/COMPARISON.md) · [ייִדיש](../yi/COMPARISON.md) · [Čeština](../cs/COMPARISON.md) · [Polski](../pl/COMPARISON.md) · [Հայերեն](../hy/COMPARISON.md) · [Русиньскый](../rue/COMPARISON.md) · [Shqip](../sq/COMPARISON.md) · [Македонски](../mk/COMPARISON.md) · [Romani](../rmy/COMPARISON.md) · **Esperanto** · [Latina](../la/COMPARISON.md)

Versio: 0.5.1 · Laste ĝisdatigita: la 28-an de novembro 2026

Preparita la 18-an de novembro 2026 por ERATA 0.3 kaj refreŝigita la 28-an de novembro 2026 por ERATA 0.5.0: nur la asertoj pri ERATA estis ĝisdatigitaj, dum la faktoj pri konkurantoj estas tiuj kolektitaj la 2026-11-18 kaj ne estis reverifitaj. Ĉiuj retaj fontoj estis alirataj la 2026-11-18 kaj uziĝis nur publikaj produktpaĝoj, dokumentaro, prezpaĝoj, privatecaj politikoj kaj ĉeoj en vendejoj de etendaĵoj. Neniu fontkodo nek reguldosiero de LanguageTool estis malfermita (clean-room-limigo, vidu CLEANROOM.md). Kie fakto troviĝis nur ĉe triaparta kolektilo, ĝi estas markita **[triaparta]**; kie fontoj malkonsentas aŭ nenio troviĝis, ĝi estas markita **[nekontrolita]**. Ciferoj pri ERATA devenas de kalkulo de la deponejo ĉe `chiuta/ERATA` kaj estas proksimumaj kie dirite.

## 1. Metodo kaj rezervoj

La propraj nombroj de ERATA estis mezuritaj loke la 28-an de novembro 2026 (versio 0.5.0): `src/core/rules/` registras 269 lingvospecifajn regulobjektojn en 27 lingvoj (ekzemple ro 18, bg 14, de 13, hu 12, it 11, en 5, fr 5, es 3, pt 2), plus 12 lingvonedependajn regulojn kaj 2 stilajn regulojn en `src/core/style.js`. Multaj el tiuj objektoj estas "tabelaj reguloj", kiuj kunigas plurajn regex-ŝablonojn, tial la nombro de objektoj nek nombras ŝablonojn nek mezuras kvaliton; la takso de ĉirkaŭ cent kontroloj el 0.3 estas anstataŭita de ĉi tiu nombro, kiu ankoraŭ ne estas revizita. Kunpakitaj Hunspell-vortaroj nun ekzistas por ĉiuj 27 lingvoj (`dict/meta.json`; 30 vortarodosieroj), sed tri el ili (crh, rmy, rue) estas partaj vortlistoj kun defaŭlte malŝaltita literumado, kaj la plimulto estas triapartaj datumoj sub siaj propraj permesiloj, pluraj nur-GPL (`dict/LICENSES.md`). La lingvodetektilo kovras ĉiujn 27 lingvojn.

Regulnombrojn de konkurantoj liverantoj preskaŭ neniam publikigas. La sola publika statistiko laŭ lingvo trovita por la motoro de LanguageTool devenas de la paĝo de projektdokumentaro kaj priskribas LanguageTool 6.6 (la 27-an de marto 2025), do ĝi aĝas ĉirkaŭ 20 monatojn. Traktu ĉiun nombron de konkurantoj sube kiel malsupran limon de tio, kio ekzistas hodiaŭ, kaj kiel momentfoton, ne aktualan kalkulon.

Noto pri la kvalito de pruvoj: la limoj de la senpaga nivelo kaj la prezoj de Premium de LanguageTool estas kontraŭdiraj tra fontoj (vidu sekcion 3.1). La prezoj de Grammarly, Ginger kaj Reverso venas plejparte de triapartaj kolektiloj, ĉar oficialaj prezpaĝoj ne ŝargiĝis per la esplorilaj iloj.

## 2. Resuma matrico

Klarigo: Y = jes, N = ne, P = parte, ? = nekontrolita.

| Kapablo | ERATA 0.5 | LanguageTool Free | LanguageTool Premium | Harper | Grammarly Free | Microsoft Editor | Denaska Chrome/Firefox | Vale | Ginger / Reverso | LTeX+ (ltex-ls-plus) |
|---|---|---|---|---|---|---|---|---|---|---|
| Funkcias tute loke | Y | N defaŭlte (reta kontrolo) | N defaŭlte | Y | N | N por gramatiko; literumo loke nur en Edge-reĝimo "Basic" | Y por baza literumo; N por Chrome "Enhanced" | Y | N | P (kunpakita motoro eblas; gastigata API nedeviga) [detaloj nekontrolitaj] |
| Teksto forlasas la aparaton | Ne (nur nedeviga reformulo per localhost) | Jes, al serviloj de la liveranto | Jes | Ne | Jes (AWS, Usono) | Jes (nubo de Microsoft) | Ne (baza); Jes (Chrome enhanced) | Ne | Jes | Ne se kunpakita; jes se elektita gastigata API |
| Konto necesas | Ne | Ne por la retejo; la paĝo de la etendaĵo diras nur Premium | Jes | Ne | Jes | Microsoft-konto | Ne | Ne | Jes por plej multaj funkcioj ? | Ne |
| Foliumila etendaĵo | Y (Chromium, Firefox; Safari netestita) | Nur retejo; etendaĵo laŭraporte nur Premium | Y | Y (Chrome, Firefox, Edge) | Y | Y (Chrome, Edge) | Enkonstruita | N | Y | N (redaktiloj) |
| Google Docs | N | N | Y (kromaĵo) | P: eldonaj notoj mencias riparojn por Google Docs [profundo nekontrolita] | Y | N ? | N | N | N ? | N |
| Poŝtelefono | N | iOS-apo | iOS-apo, aliaj ? | N | Y (klavaroj) | per Microsoft-apoj ? | literumo de la operaciumo | N | Y (Reverso-apoj) | N |
| Labortabla apoj | N | Windows/macOS-apoj | sama | macOS-apo | Windows/macOS | Word | n/a | CLI | Y | per redaktiloj |
| Lingvodetekto laŭ alineo | Y | Y ? | Y ? | N (nur angla) | ? | ? | N | N | ? | P (reĝimo "auto" en 18.7.0) |
| Restaŭro de diakritaĵoj | Y (ro, fr, es, pt) | N ? | N ? | N | N ? | N ? | N | N | N ? | N |
| Propraj regex-reguloj | Y | N (Premium havas stilgvidilon) | Y (Persona Stilgvidilo, CSV-importo) | N ? | N | N | N | Y (YAML, regex) | N | per agordo de LanguageTool |
| Importo de Hunspell-vortaroj | Y | N | N | N | N | N | Y (instaleblaj vortaroj) | Y | N | N ? |
| LLM / AI-reskribo | Nedeviga, nur loka, defaŭlte malŝaltita | 3 ĝis 5 tage (fontoj malkonsentas) | Senlima parafrazo | N (eksplicite sen LLM) | 100 petoj monate (Free) | Rafinadoj postulas Microsoft 365 | N | N | Y | N |
| Malfermita fonto | Y (Apache-2.0) | Motoro Y; etendaĵo N | sama | Y (Apache-2.0) | N | N | Y (foliumiloj) | Y (MIT) | N | Y |
| Kosto | Senpaga | Senpaga (limigita) | Vidu 3.1 | Senpaga | Senpaga; Pro vidu 3.4 | Baza senpaga; M365 por rafinadoj | Senpaga | Senpaga | Vidu 3.8 | Senpaga |

## 3. Rezultoj laŭ produktoj

### 3.1 LanguageTool (senpaga kaj Premium)

Funkciada modelo: nubo defaŭlte. La ĉeo en Chrome Web Store (versio 11.5.0, ĝisdatigita la 21-an de oktobro 2026, ĉirkaŭ 2.000.000 uzantoj, takso 3,3) deklaras, ke teksto estas sendata al languagetool.org per ĉifrita konekto defaŭlte kaj ke la programisto malkaŝas kolekton de personaj komunikadoj, retejaj enhavoj kaj uzantaj agadoj. Fonto: https://chromewebstore.google.com/detail/ai-grammar-checker-paraph/oldceeleldhonbafppcapldpdifcinji (alirita 2026-11-18). Mem-gastigata servilo eblas kaj la etendaĵo povas direkti al ĝi, sed triaparta recenzo diras, ke la mem-gastigata servilo enhavas nur bazajn regulojn **[triaparta, https://hackceleration.com/labs/switch/languagetool]**.

Kiuj datumoj foriras: la privateca politiko (https://languagetool.org/legal/privacy, alirita 2026-11-18) diras, ke ĝi prilaboras enigitan tekston kaj metadatenojn kiel IP, uzantan ID kaj fontan URL, ke foliumilaj etendaĵoj povas kolekti enhavon kaj metadatenojn de vizititaj retejoj dum seanco, ke konservado daŭras "komerce racian periodon" sen specifa periodo, kaj ke seancoreludaj kaj analizaj iloj estas uzataj ĉe la ejoj de la liveranto. Ĝi ankaŭ deklaras, ke enigoj de uzantoj de LanguageTool ne estas uzataj por trejni la modelojn de la liveranto. La politiko ne mencias EU-datumlokon kaj citas translokigajn garantiojn por prilaborado ekster EEA.

Grava kaj nesolvita kontraŭdiro pri aliro al la etendaĵo: oficiala helpa artikolo diras, ke la foliumila etendaĵo nun disponeblas nur al Premium-abonantoj kaj ke senpagaj uzantoj konservas la retan Gramatikokontrolilon kaj la Parafrazilon (https://help.languagetool.org/hc/en-us/articles/39254502438551). La teksto de Chrome Web Store ricevita la saman tagon diras "Neniu konto necesas por uzi ĉi tiun etendaĵon". Triaparta recenzo diras, ke la etendaĵo fariĝis nur-Premium en 2026 sen preciza dato **[triaparta]**. La aŭtoro de ERATA devus kontroli tion instalante la aktualan etendaĵon, ĉar ĝi estas la plej favora ununura merkata fakto por senpaga, loka alternativo.

Signolimoj, ĉiuj kontraŭdiraj **[nekontrolita]**: la Premium-paĝo ricevita ĉe https://languagetool.org/premium montras 2.000 signojn por kampo (senpaga) kaj 150.000 (Premium); oficiala helpa artikolo montras 10.000 kaj 100.000 (https://help.languagetool.org/en/articles/307894-what-is-the-difference-between-the-free-version-of-languagetool-and-languagetool-premium); programara elŝuta listo montras 10.000 kaj 40.000 (https://www.majorgeeks.com/files/details/languagetool.html); kolektilo montras 20.000 kaj 150.000 **[triaparta]**. La verŝajna klarigo estas, ke limoj malsamas laŭ surfaco (retejo, etendaĵo, API) kaj ŝanĝiĝis kun la tempo, sed tio ne estis konfirmita.

Prezo: la oficialaj prezoj ne ŝargiĝis. Kolektiloj donas 69,90 $ jare kaj 24,90 $ monate **[triaparta]**, alia donas 4,99 $ monate **[triaparta]**; elŝuta listo donas 69,90 $ jare (majorgeeks, supre). Ne citu prezon sen kontroli la vivan paĝon.

Lingvoj kaj profundo: la liveranto diras 30 aŭ pli da lingvoj, kun la plibonigitaj Premium-kontroloj kovrantaj la anglan, germanan, francan, hispanan, nederlandan, polan kaj portugalan (https://languagetool.org/premium). Ĝia artikolo pri lingva subteno (eldonita la 13-an de junio 2025, reviziita la 10-an de marto 2026) listigas la italan kaj rumanan nur kiel "ankaŭ subtenatajn" kaj diras, ke reformulo ne kovras ilin (https://languagetool.org/insights/post/product-languages-supported/). La hungara ne estas menciita tie kaj ne estas en la lingva tabelo de la projekto. Tiu tabelo (https://dev.languagetool.org/languages, LanguageTool 6.6, marto 2025) donas XML-regulnombrojn: rumana 457, itala 141, germana 5.224, franca 6.984, hispana 1.644, portugala 2.919, angla 6.074, kaj montras por la rumana kaj itala neniun regulŝanĝon dum la lastaj ses monatoj (ĝia kolumno "Activity"; la paĝo mem ne uzas etikedon "inactive"). Tiuj estas statistikoj de la projekto de la liveranto, ne kvalitmezuroj, sed ili montras la skalan diferencon kun la 269 lingvospecifaj regulobjektoj de ERATA por ĉiuj 27 lingvoj kune. Eĉ por la rumana, kie LanguageTool laŭraporte stagnas, ĝia nombro de 457 reguloj estas multe super la 18 regulobjektoj de ERATA, tial la avantaĝo de ERATA en la rumana kuŝas en celitaj reguloj kaj diakritaĵoj, ne en nombro.

Platformoj: foliumilaj aldonaĵoj por Chrome, Edge, Firefox, Opera, Safari; retpoŝtaj aldonaĵoj (Gmail, Outlook beta, Apple Mail, Thunderbird); Google Docs, Word, Pages, LibreOffice; Windows-, macOS- kaj iOS-apoj (https://languagetool.org/premium).

Projekta agado: la ĉeo de la etendaĵo montras version 11.5.0 la 21-an de oktobro 2026 (vendeja ligilo supre). Pri la malfermfonta motoro, la paĝo de la ellaborista vojmapo diras, ke la lasta numerita eldono, kiun ĝi listigas, estas 6.6 (la 27-an de marto 2025) kaj ke ekde tiam la projekto uzas ĉiutagajn momentfotojn sen novaj numeritaj ZIP-dosieroj (https://dev.languagetool.org/roadmap). Tamen la eldonaj notoj de LTeX+ referencas kunpakitan LanguageTool 6.7 (oktobro 2025) kaj 6.8 (junio 2026) (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html), do la motoro evidente ankoraŭ vivas. La kontraŭdiro de paĝoj estas markita **[nekontrolita]**.

Alirebleco: neniu alirebleca deklaro nek konformeca aserto troviĝis **[nekontrolita]**.

### 3.2 Harper

Funkciada modelo: tute loka; la retejo diras, ke kontrolo funkcias sur la aparato, sen telemetrio, sen LLM, kaj ke datumoj neniam forlasas la aparaton (https://writewithharper.com/). La ĉeo en la Chrome-vendejo diras, ke la programisto ne kolektos nek uzos datumojn; permesoj en Firefox estas langetoj kaj datumoj de ĉiuj retejoj (https://addons.mozilla.org/en-GB/firefox/addon/private-grammar-checker-harper).

Lingvoj: nur angla (usona, brita, kanada, aŭstralia, barata); aliaj lingvoj estas priskribitaj kiel estonta celo. Tial Harper ofertas nenion por ro/fr/es/pt/de/it/hu. Regulnombro: ne publikigita (tion diras https://www.everydev.ai/tools/harper) **[nekontrolita]**.

Limoj: neniu deklarita signolimo; la liveranto asertas sugestojn sub 10 ms.

Prezo: senpaga, Apache-2.0.

Platformoj: macOS-labortabla apo, Chrome-, Edge- kaj Firefox-etendaĵoj, VS Code, Obsidian, Neovim, Zed, WordPress, agordoj por Emacs/Helix/Sublime, lingva servilo, JavaScript-biblioteko kaj Rust-crate (https://writewithharper.com/). Eldonaj notoj de v3.1.0 mencias traktadon de Google Docs kaj plibonigojn de WordPress Gutenberg (https://newreleases.io/project/github/Automattic/harper/release/v3.1.0), do Google Docs verŝajne estas subtenata per la etendaĵo, sed neniu paĝo de la liveranto tion konfirmas **[nekontrolita]**.

Agado: versio 3.2.0 en Chrome Web Store kaj en la Firefox-listoj, ĝisdatigita la 13-an de novembro 2026, ĉirkaŭ 30.000 Chrome-uzantoj kaj 6.242 Firefox-uzantoj (ligiloj supre kaj https://chromewebstore.google.com/detail/private-grammar-checking/lodbfhdipoipcjmlebjbgmmgekckhpfb). Tre aktiva.

Alirebleco: nenio troviĝis **[nekontrolita]**.

### 3.3 Grammarly (senpaga)

Funkciada modelo: nubo. La propra sekureca FAQ de Grammarly diras, ke datumoj estas prilaborataj sur AWS-serviloj en Usono, ĉifritaj dum transporto kaj ripozo, ke anonimigitaj kaj agregitaj specimenoj de uzanta enhavo povas esti uzataj por plibonigi servojn krom se la uzanto malakceptas, kaj ke generaj AI-petoj iras al provizantoj de grandaj lingvaj modeloj, kiuj ne rajtas trejniĝi per la enhavo (https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ).

Lingvoj: la kompanio anoncis la 10-an de septembro 2025 plurlingvan gramatikon kaj literumon por la hispana, franca, germana, portugala kaj itala (https://www.grammarly.com/blog/product/multilingual-support-launch/), kaj la 11-an de marto 2026 vastigis realtempan gramatikon kaj literumon al 22 lingvoj inkluzive de la hungara kaj rumana kiel beta, kiu ofertas nur korektojn, kun klareco kaj tono venontaj (https://www.grammarly.com/blog/product/multilingual-support-in-additional-languages/). La artikolo diras, ke la kvalito ankoraŭ estas rafinata. Profundo por ro kaj hu estas do nepruvita kaj verŝajne pli maldika ol por la angla.

Limoj de la senpaga plano: 100 AI-petoj monate, baza gramatiko kaj literumo, tonodetekto sen tonoŝanĝo, neniuj tutfrazaj reskriboj nek plagiatkontrolo **[triaparta: https://eesel.ai/blog/grammarly-pricing, 9 junio 2026 kaj https://costbench.com/software/ai-writing-tools/grammarly/free-plan]**. Pro kostas 12 $ por membro monate kun jara fakturado (144 $ antaŭe) aŭ 30 $ monate kun monata fakturado **[triaparta]**. Signolimoj: neniu troviĝis **[nekontrolita]**.

Platformoj: foliumila etendaĵo, Windows- kaj Mac-labortablaj apoj, iOS- kaj Android-klavaroj, Google Docs (materialo de kolektiloj kaj liveranto; aserto pri klavaro de https://costbench.com supre **[triaparta]**).

Agado: lanĉoj de novaj lingvoj en septembro 2025 kaj marto 2026, do tre aktiva. Alirebleco: neniu deklaro kontrolita **[nekontrolita]**.

### 3.4 Microsoft Editor

Funkciada modelo: nubo por gramatiko. La subtena paĝo de Microsoft diras, ke en Edge tajpita teksto por literumo kaj gramatiko iras al nuba servo de Microsoft, kiu ne konservas ĝin kaj forigas ĝin post prilaborado, ke tekstoprognozo kaŝmemoras tajpitajn signojn ĝis 30 tagojn kiam ŝaltita, kaj ke la literumo "Basic" de Edge funkcias nur sur la aparato (https://support.microsoft.com/en-au/office/welcome-to-the-microsoft-editor-browser-extension-9a5ee6c4-f6b7-4b26-bbca-cd38a8b44d6a). La etendaĵo bezonas Microsoft-konton.

Lingvoj: pli ol 20. Laŭ la disponebla tabelo de Microsoft, inter la ok origine celitaj lingvoj (ro, en, fr, es, pt, de, it, hu), la angla, franca, hispana, portugala (ambaŭ variantoj), germana, itala kaj hungara havas literumon, gramatikon kaj rafinadojn, dum la rumana havas nur literumon (https://support.microsoft.com/en-au/word/editor-s-spelling-grammar-and-refinement-availability-by-language). Tio faras Microsoft Editor la plej forta establita ilo por la hungara inter la studitaj kaj pli malforta ol la celitaj reguloj de ERATA por rumana gramatiko.

Senpaga kontraŭ pagita: senpaga donas bazan literumon kaj gramatikon; rafinadoj (klareco, konciziĝo, formaleco, vortprovizo) postulas Microsoft 365 (https://support.microsoft.com/office/microsoft-editor-checks-grammar-and-more-in-documents-mail-and-the-web-91ecbe1b-d021-4e9e-a82e-abc4cd7163d7). Signolimoj: ne troviĝis **[nekontrolita]**. Platformoj: Edge enkonstruita, Chrome- kaj Edge-etendaĵoj, Word por reto, Word por Windows, Outlook en reto. Agado kaj alirebleca deklaro: nekontrolitaj; produktoj de Microsoft ĝenerale publikigas alireblecajn konformecajn raportojn, sed neniu estis ricevita **[nekontrolita]**.

### 3.5 Denaska literumkontrolo de Chrome kaj Firefox (Hunspell)

Chrome havas bazan literumkontrolon provizatan de la foliumilo aŭ operaciumo, kiu ne sendas tekston al Google, kaj "plibonigitan" literumkontrolon, kiu sendas al Google tekston tajpitan en la foliumilo (https://support.google.com/chrome/answer/12027911). Firefox substrekas nekonatajn vortojn en plurliniaj tekstokestoj per instalitaj vortaroj, lasas uzantojn aldoni vortarojn kaj ŝalti plurajn samtempe, kaj notas, ke kelkaj lingvoj ne liveras vortaron pro licencaj kialoj (https://support.mozilla.org/fi/kb/how-do-i-use-firefox-spell-checker). Neniu faras gramatikon. Lingvoj kaj platforma kovro sekvas la vortarojn de la foliumilo kaj OS; la Chrome-paĝo ne listigas lingvojn **[nekontrolita]**. Ambaŭ estas senpagaj kaj lokaj (baza reĝimo) kaj estas la bazlinio, kiun ERATA devas superi en literuma kvalito. Ĉu la propra Hunspell-motoro de ERATA egalas la denaskan sugestan kvaliton, ne estis komparnormita ĉi tie.

### 3.6 Vale

Vale estas komandlinia prozolinter sub MIT-permesilo por Windows, macOS kaj Linux, konstruita sur YAML-stildosieroj, kiuj povas uzi regulajn esprimojn (https://docs.vale.sh). Ĝi ne faras ĝeneralan gramatikokontrolon kaj mem ne donas konsilojn. Ĝi subtenas ne-anglajn Hunspell-vortarojn per propra regulo `spelling`, kun deklarita limigo, ke direktivoj `MAP`, `KEY` kaj `PHONE` ne estas legataj por sugestoj (https://docs.vale.sh/guides/hunspell). Versio 3.22.0 estas listigita ĉe eldona spurilo kun dato nur kiel "antaŭ 2 monatoj", do proksimume septembro 2026 **[triaparta; preciza dato nekontrolita: https://newreleases.io/project/github/vale-cli/vale/release/v3.22.0]**. Loka, neniuj datumoj forlasas la maŝinon. Neniu GUI kaj neniu foliumila integriĝo. Neniu signolimo troviĝis. Alirebleco ne aplikiĝas en la sama senco; ne kontrolita.

### 3.7 LTeX kaj LTeX+ (ltex-ls-plus)

LTeX+ estas lingva servilo kaj VS Code-etendaĵo, kiu aplikas LanguageTool al LaTeX, Markdown, Typst, AsciiDoc, Org, Quarto, reStructuredText kaj aliaj markadoj, en ĉirkaŭ 40 lingvoj inkluzive de de, fr, es, pt, it kaj aliaj (https://ltex-plus.github.io/ltex-plus/supported-languages.html). La hungara kaj rumana ne estis nomitaj en la legebla parto de la paĝo **[nekontrolita]**. Plej nova eldono 18.7.0 datita la 13-an de junio 2026, kunpakante LanguageTool 6.8, kun pliiga realkontrolo de alineoj; 18.7.1 listigita kiel venonta (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html). Ĝi povas funkcii kontraŭ kunpakita kontrolilo aŭ LanguageTool-servilo kaj povas preni kredencojn de LanguageTool Premium, do ĉu datumoj forlasas la maŝinon dependas de agordo; la oficialaj paĝoj ne deklaris eksplicite senretan konduton **[nekontrolita]**. La originala projekto LTeX priskribas sin kiel posteulon de forlasita etendaĵo kaj ĝia retejo montras pli malnovajn versionumerojn; ĝia lasta eldona dato ne povis esti fiksita **[nekontrolita]**. Platformoj: VS Code, Emacs, Neovim, Sublime, Helix kaj ajna LSP-kliento (https://ltex-plus.github.io/ltex-plus/installation-usage.html). Ne estas foliumila ilo, do ĝi interkovras ERATA nur per komuna uzo de senreta motoro.

### 3.8 Ginger kaj Reverso

La gramatikokontrolilo de Reverso estas listigita kiel kovranta la anglan, hispanan, francan kaj italan (traduko 28 lingvoj), kun senpagaj apoj por Mac, Windows, iOS kaj Android kaj Chrome-, Edge- kaj Firefox-etendaĵoj; senpaga nivelo limigas tekstolongon kaj dokumentvolumon sen publikigitaj nombroj sur la uzita paĝo; reviziita la 13-an de septembro 2026 **[triaparta: https://tooldirectory.ai/tools/reverso]**. Ĝi estas nuba laŭ tio, kio povas esti dedukita; neniu privateca politiko estis legita **[nekontrolita]**. Nek la rumana nek la hungara nek la germana nek la portugala estas listigitaj por la gramatikokontrolilo de Reverso en tiu fonto.

Ginger: Chrome-ĉeo diras, ke traduko kovras 40 aŭ pli da lingvoj kaj ke Ginger "ne konservas ajnajn personajn datumojn" (https://chrome.google.com/webstore/detail/ginger-ai-grammar-spell-c/kdfieneakcjfaiglcfcgkidlkmlijjnh/reviews). Kolektilo donas Premium je 13,99 $ monate kaj senpagan planon kun ĉiutaga korekta limo de nepublikigita grandeco **[triaparta: https://toolradar.com/tools/ginger-software/pricing]**. Gramatikaj lingvoj de Ginger ne estis fiksitaj **[nekontrolita]**, nek la dato de ĝia lasta eldono.

## 4. Lingva profundo por la ok origine celitaj lingvoj

| Lingvo | ERATA 0.5 | LanguageTool | Harper | Grammarly | Microsoft Editor | Denaska foliumilo | LTeX+ |
|---|---|---|---|---|---|---|---|
| ro | Kunpakita Hunspell (ĉirkaŭ 181 mil vortarerojn), 18 regulobjektoj, restaŭro de diakritaĵoj | 457 XML-reguloj, neniu regulŝanĝo dum 6 monatoj (momentfoto 6.6); ne en reformulo | N | Beta, nur korektoj (mar 2026) | Nur literumo | Literumo se vortaro instalita | Inkluzivita per LanguageTool, profundo kiel LT |
| en | Kunpakitaj US kaj GB (ĉirkaŭ 50 mil eroj en la US-dosiero), 5 regulobjektoj | 6.074 XML-reguloj plus 686 konfuzaj paroj (LT 6.6) | Jes, profunda kaj rapida, nombro nepublikigita | Jes, plej forta | Jes | Literumo | Jes |
| fr | Kunpakita (ĉirkaŭ 85 mil eroj), 5 regulobjektoj, spacreguloj, diakritaĵoj | 6.984 XML-reguloj | N | Jes (ekde sep 2025) | Jes | Literumo | Jes |
| es | Kunpakita (ĉirkaŭ 58 mil eroj), 3 regulobjektoj, renversitaj signoj, diakritaĵoj | 1.644 XML-reguloj | N | Jes | Jes | Literumo | Jes |
| pt | Kunpakita (plej granda vortaro, ĉirkaŭ 312 mil eroj; BR kaj PT), 2 regulobjektoj | 2.919 XML-reguloj, tre aktiva | N | Jes | Jes (BR kaj PT) | Literumo | Jes |
| de | Kunpakita (ĉirkaŭ 258 mil eroj, GPL), 13 regulobjektoj | 5.224 XML-reguloj | N | Jes | Jes | Literumo | Jes |
| it | Kunpakita (ĉirkaŭ 95 mil eroj, GPL), 11 regulobjektoj | 141 XML-reguloj, neniu regulŝanĝo dum 6 monatoj (momentfoto 6.6) | N | Jes | Jes | Literumo | Jes |
| hu | Kunpakita (ĉirkaŭ 98 mil eroj, MPL-2.0 elektita), 12 regulobjektoj; lingvodetekto inkluzivita; ne taksita sur realmonda teksto | Ne en la lingva tabelo | N | Beta, nur korektoj | Literumo, gramatiko, rafinadoj | Literumo se vortaro instalita | Nekonfirmita |

La vortarograndecoj de ERATA estas krudaj liniokalkuloj de `.dic`-dosieroj kaj ne estas mezuro de ĝusteco. La aliaj 19 lingvoj (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy, eo, la) ne estas komparataj ĉi tie: ili estis ekster la origina amplekso kaj kovro de konkurantoj ne estis esplorita por ili. Nombroj de konkurantoj estas la propra statistiko de la projekto por la momentfoto de 2025 (sekcio 3.1).

## 5. Kie ERATA malgajnas

La plej malforta punkto de ERATA estas kruda gramatika kovro. Kun ĉirkaŭ 270 mane skribitaj regulobjektoj disvastigitaj tra 27 lingvoj (de 2 ĝis 18 por lingvo, kaj nur 2 ĝis 5 en en, es, fr kaj pt), ĝi ne povas egali motorojn kun miloj da reguloj por ĉefa lingvo, kaj ĝia propra README koncedas, ke ĝi havas malpli da gramatikaj reguloj ol establitaj kontroliloj. Eĉ en la angla, kie ĝia regularo (kvin regulobjektoj) estas la plej maldika rilate al la merkato, ĝi alfrontas Harper, senpagan lokan konkuranton sub tre aktiva evoluigo, kaj Grammarly. La lingvoj aldonitaj en 0.4.0 kaj 0.5.0 estas kovritaj plejparte per vortara literumo kaj kelkaj tipografiaj kaj gramatikaj kontroloj, kaj tri el ili (la krimea tatara, rusina, romaa) nur per partaj vortlistoj kun defaŭlte malŝaltita literumado; Microsoft Editor kaj la beta de Grammarly kovras plurajn el tiuj lingvoj kaj la hungaran kun multe pli da profundo.

Pri AI kaj stilo, ERATA ofertas nur du stilajn regulojn, Flesch-similan legeblan poentaron kaj nedevigan reskribon, kiun la uzanto devas konekti al modelo en localhost. Grammarly, LanguageTool Premium kaj Microsoft 365 Editor ofertas klarecon, tonon, konciziĝon kaj unuklakan reskribon en la kontrolilo sen agordo. La reformula vojo de ERATA postulas, ke la uzanto funkciigu sian propran inferencan motoron, kio estas reala baro por la ne-teknika publiko, kiu alie aprezus privatec-unuan ilon.

La statistika tavolo mankas. Serĉo en la fontkodo pri n-grama, frekvenca aŭ konfuzparaj logiko trovis nenion. LanguageTool raportas konfuzparajn datumojn (686 paroj por la angla en la momentfoto de 2025), kiuj kaptas erarojn de realaj vortoj kiel there/their, kiujn Hunspell ne vidas kaj kiujn regex-reguloj kovras nur por mane elektitaj frazoj. ERATA ankaŭ ne havas vortofrekvencan ordigon por literumaj sugestoj, do la ordo de sugestoj dependas nur de heŭristikoj de redakta kosto, kaj ĝia trafoprocento en la unua pozicio ne estis mezurita kontraŭ denaskaj foliumilaj literumkontroliloj.

Ne ekzistas lernado el kunteksto. Grammarly kaj aliaj adaptiĝas al la akceptitaj kaj ignoritaj sugestoj de la uzanto, domajna vortprovizo kaj teamaj stilgvidiloj. ERATA havas personan vortaron kaj proprajn regex-regulojn, kiuj estas manaj. Premium-LanguageTool ofertas personan stilgvidilon kun CSV-importo; ERATA havas la regex-regulan redaktilon, sed nenion similan al komuna teama agordo.

La surfaca kovro estas mallarĝa. Ne ekzistas subteno de Google Docs (kanvasa redaktilo, kiel la README koncedas), neniu poŝtelefona subteno, neniu labortabla aŭ tutsistema integriĝo, kaj neniu aldonaĵo por Word, Outlook aŭ retpoŝto. Safari estas netestita kaj aŭtomataj testoj funkcias nur sur Chromium. La distribua stato en vendejoj de etendaĵoj ne estas dokumentita en la deponejo, do trovebleco, aŭtomata ĝisdatigo kaj vendeja kontrolo estas malfermitaj demandoj.

Ekzistas ankaŭ pruva breĉo. Precizeco-, revoko- kaj falsalarmaj ciferoj ekzistas nur por taksaj aroj verkitaj de la aŭtoro (`npm run eval`), ne por sendependa korpuso, neniu ekstera aliregebleca revizio troviĝis, kaj la projekto estas kelkajn tagojn aĝa (unuaj eldonoj datitaj la 18-an de novembro 2026), do ĝi havas neniun uzantan bazon, neniun problemhistorion kaj neniun registron de prizorgado, kio gravas por iloj, sur kiuj uzantoj fidas ĉiutage. Ĉiuj tradukoj de interfaco kaj dokumentaro krom la ok kernaj lingvoj estas nereviziitaj maŝintradukoj, kaj la 30 kunpakitaj vortaroj estas triapartaj datumoj sub siaj propraj permesiloj, pluraj nur-GPL, kiujn reuzanto devas respekti; la etenda pakaĵo estas ĉirkaŭ 37 MB zipita.

## 6. Kie ERATA gajnas

La plej forta argumento de ERATA estas arkitektura privateco. Ĝi havas neniun servilon, neniun konton, neniun telemetrion kaj neniun retan permeson krom nedeviga, defaŭlte malŝaltita localhost-reformula finpunkto (PRIVACY.md). LanguageTool, Grammarly kaj Microsoft Editor ĉiuj sendas tekston al nuboj de liverantoj kaj la politiko de LanguageTool malkaŝas etendaĵ-nivelan kolekton de enhavo kaj metadatenoj, seancoreludon kaj analizilojn, kaj nespecifitan konservoperiodon. Nur Harper kaj Vale kongruas kun ĉi tiu eco, kaj Harper kovras nur la anglan, dum Vale estas ilo por programistoj.

La dua avantaĝo estas la kombino de lingvoj kun senreta funkciado. Inter lokaj iloj, Harper kovras nur la anglan; denaska foliumila literumkontrolo kovras literumon en multaj lingvoj sen gramatiko; Vale postulas agordon. ERATA estas la sola recenzita produkto, kiu liveras lokan literumon plus celitajn regulojn por la rumana, franca, hispana, portugala kaj angla, kaj lokan vortaran literumon por 27 lingvoj entute, en foliumila etendaĵo. Specife por la rumana, la projektopaĝo de LanguageTool montras neniujn lastatempajn regulŝanĝojn por la lingvo kaj Microsoft Editor ofertas nur literumon, do la dediĉitaj reguloj de ERATA (cedilla kontraŭ komo sub, "să/sa", "într-un", "între 5 și 10", komoj antaŭ "dar/însă", pleonasmoj, klitikoj, "iar/i-ar") adresas niĉon, kiun establitaj ludantoj malbone servas. Restaŭro de diakritaĵoj por ro, fr, es kaj pt estas funkcio, kiun neniu el la aliaj produktoj dokumentitaj en ĉi tiu studo reklamas, kvankam foresto ne estis ĝisfunde kontrolita por ĉiu konkuranto.

Trie, ERATA estas libera de la prezaj kaj limaj turbulencoj ĉirkaŭ LanguageTool, kies propraj paĝoj malkonsentas pri senpagaj limoj de 2.000 ĝis 20.000 signoj kaj kies etendaĵo nun eble postulas abonon. ERATA ne havas limon en sia uzant-fronta dezajno, sed la fona skripto detranĉas la kontrolatan tekston je 80.000 signoj (extension/background.js), kio ankoraŭ estas multe super la senpagaj limoj de LanguageTool kaj komparebla al LanguageTool Premium, kaj efikeco kun grandaj tekstoj ne estis testita. Kvare, etendebleco estas nekutima: uzantoj povas importi ajnan Hunspell-vortaron, skribi regex-regulojn, starigi ŝaltilojn laŭ retejo kaj importi aŭ eksporti agordojn, kombino alie trovata nur en Vale, kiu ne havas foliumilan fasadon. Kvine, alireblaj markiloj (ondaj, plenaj, strekitaj, punktitaj substrekoj) kaj nenorma supertavolo, kiu ne ŝanĝas la DOM de la paĝo, estas eksplicitaj dezajnaj celoj; neniu aserto pri alirebleco de konkurantoj troviĝis, sed la alirebleco de ERATA mem ne estis sendepende revizita. Fine, la MIT-permesilo por la kodo (la kunpakitaj vortaroj konservas siajn proprajn permesilojn) kaj la dokumentita clean-room-procezo faciligas reuzon en publik-sektoraj medioj kiel aĉetkontroloj, kie nubaj gramatikaj servoj ne estas permesataj.

## 7. Prioritigitaj breĉoj fermendaj (maksimume 15)

Skalo de peno: S estas tagoj, M estas semajnoj, L estas monatoj. La ordo reflektas la influon sur la deklarita promeso de la produkto (loka, plurlingva, profunda rumana) kaj sur kredindeco.

1. Konstrui taksan korpuson kaj publikigi precizecon, revokon kaj falsa-pozitivajn procentojn laŭ lingvo (unue ro, en, fr, es, pt), inkluzive de komparo kun nur-Hunspell bazlinio. Sen ĝi ĉiu supra aserto estas nemezurita. Peno M.
2. Vastigi gramatikan regulkovron en la celitaj lingvoj, komencante per la plej oftaj realaj eraroj en ro, poste en, fr, es, pt, uzante nur originalajn fontojn (korpusa esplorado, oficialaj ortografiaj referencoj, gramatikaj manlibroj). Peno L, daŭra.
3. Aldoni statistikan tavolon por eraroj de realaj vortoj: konfuzaj paroj kaj kompakta n-grama aŭ vortofrekvenca modelo por lingvo, konstruita el libere permesilitaj korpusoj, kaj uzi vortofrekvencon por ordigi literumajn sugestojn. Peno L.
4. Hungara: farita en 0.5.0 (kunpakita vortaro, lingvodetekto kaj regularo kun 12 regulobjektoj); restas takso sur realmonda teksto. Peno S.
5. Germana kaj itala: vortaroj kunpakitaj sub siaj GPL-permesiloj kaj regularoj vastigitaj al 13 kaj 11 regulobjektoj en 0.5.0; restas takso kaj pliaj reguloj. Peno M.
6. Subteno de Google Docs, ekzemple per dokumenttekstoeksporto aŭ la alirebla DOM-reĝimo se disponebla, kontrolita kontraŭ kiel Harper traktas ĝin (ĝia mekanismo estas nekontrolita ĉi tie). Peno L.
7. Poŝtelefono: taksi subtenon de etendaĵoj en Firefox por Android kaj Safari-iOS-konstruon; funkciigi kaj dokumenti la Safari-vojon nuntempe markitan netestita. Peno M ĝis L.
8. Stilaj kaj klarecaj kontroloj, kiuj ne bezonas AI: pasivo, vortoplenaĵo, nominaligo, frazlongaj variantoj laŭ lingvo, ripetitaj frazkomencoj, inkluzivlingvaj listoj kiel nedevigaj pakaĵoj. Peno M.
9. Faciligi la nedevigan lokan LLM-reskribon: gvidata agordo por oftaj lokaj rultempoj, prompt-ŝablonoj laŭ lingvo kaj nedeviga en-foliumila modelo, por ke localhost-servilo ne estu deviga. Peno M ĝis L.
10. Kuntekstolernado, kiu restas loka: memori akceptitajn kaj ignoritajn sugestojn laŭ retejo kaj kampo, proponi aldoni oftajn nekonatajn vortojn al la persona vortaro, kaj regularojn laŭ domajno. Peno M.
11. Kunhavigeblaj regularoj kaj teama agordo: subskribita, versiigita importa formato por propraj reguloj kaj vortaroj, funkcie komparebla al Vale-stiloj aŭ stilgvidilo kun CSV-importo, plus disponigo per administrataj politikoj por organizaĵoj. Peno M.
12. Transfoliumila testa aŭtomatigo por Firefox kaj, kie eble, Safari en CI, kaj regresa serio el la taksa korpuso. Peno S ĝis M.
13. Sendependa alirebleca revizio (anoncoj de problemoj per ekranlegilo, korekta fluo nur per klavaro, kontrasto de markiloj, alt-kontrasta reĝimo) kaj publikigo de konformeca deklaro. Peno S ĝis M.
14. Vendeja distribuo kaj fidosignaloj: publikigi en Chrome Web Store, Edge Add-ons kaj Firefox Add-ons, kun reprodukteblaj konstruoj kaj publika ritmo de ŝanĝaro. Peno S.
15. Nedeviga lingva-servila aŭ komandlinia fasado, kiu reuzas la kernan motoron, por ke ĝi povu servi redaktilojn kaj dokumentarajn dukton, areo kie LTeX+ kaj Vale estas establitaj. Peno M.

## 8. Eroj, kiuj ne povis esti kontrolitaj

La vivaj prezoj de LanguageTool Premium kaj Grammarly Pro; la ĝustaj senpagaj kaj Premium-signolimoj de LanguageTool; ĉu la foliumila etendaĵo de LanguageTool ankoraŭ funkcias sen abono; la regulnombro de Harper kaj ĝia preciza subteno de Google Docs; regulnombroj de LanguageTool por 2026; la dato de Vale 3.22.0 kaj de la lastaj eldonoj de Ginger kaj Reverso; ajnaj alireblecaj deklaroj de konkurantoj; gramatikaj lingvoj kaj privatecaj kondiĉoj de Reverso kaj Ginger; ĉu LTeX+ kontrolas la hungaran kaj rumanan kaj kiel ĝi kondutas tute senrete; kaj la propra sugesta kvalito de ERATA, ĝia falsa-pozitiva procento kaj ĝia konduto sur la 27 kunpakitaj vortaroj preter la propraj taksaj aroj de la aŭtoro.
