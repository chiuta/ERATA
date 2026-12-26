# Ŝanĝaro

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · **Esperanto** · [Latina](../la/CHANGELOG.md)

Versio: 0.5.2 · Laste ĝisdatigita: la 26-an de decembro 2026

## 0.5.2 — 2026-12-26
### Aldonite
- Butono **„Kontroli ĉu estas nova versio”** en la ŝprucfenestro, en ĉiuj 27 lingvoj de la interfaco. Nur kiam oni premas ĝin, ĝi petas de `api.github.com` la liston de eldonoj kaj diras, ĉu estas pli nova; nenio estas elŝutata aŭ instalata. GitHub tiam vidas vian IP-adreson. La enhava sekureca politiko nun permesas ankaŭ konektojn al `api.github.com`, kaj al neniu alia ekstera adreso; neniu nova permeso.

## 0.5.1 — 2026-11-28
### Ŝanĝite
- **Sekureca revizio.** La mesaĝado inter la paĝa skripto kaj la fona skripto estas limigita; enhava sekureca politiko ŝlosas la paĝojn de la etendaĵo (neniuj foraj skriptoj, kadroj aŭ datenoj); la libervola reformulo per loka modelo akceptas nur simplajn http-adresojn `localhost` / `127.0.0.1`, sen identigiloj, kaj rifuzas plusendojn; la konstruo estas reproduktebla kaj malsukcesas ĉe ajna alia reta alvoko, eval aŭ enmeto de HTML; `LICENSE` kaj `NOTICE` troviĝas en la pako; CI-agoj estas fiksitaj al SHA-oj de komitoj.
- **Permesiloj de vortaroj.** Por ĉiu vortaro estas liveritaj permesilaj avizoj; la bulgara nun estas redistribuata sub GPL-2.0 (la fiksita revizio de la fonto enhavas nur tiun tekston; la trobla permesilo estas atestita nur de npm-metadatenoj) kaj aliĝas al la listo «nur GPL»; pri la kroata la README notas, ke la versio de LGPL ne estas specifita en la fonto.

### Riparite
- **Dokumentaro, tradukoj kaj retejo:** instala komando por Safari (`dist/safari`), malmodernaj aŭ nekontrolitaj asertoj en la komparoj, grandoj kaj versioj, linio pri postuloj, korektoj de miksitaj alfabetoj kaj terminologio en la interfaco kaj README-oj, privateca teksto laŭ la realaj permesoj, meta-etikedoj de la retejo, dekstre-maldekstra aranĝo kaj superfluo sur malgrandaj ekranoj.
- Diversaj korektoj el la revizioj de la motoro kaj de la etendaĵo.

## 0.5.0 — 2026-11-28
### Aldonite
- **27 lingvoj**: Esperanto kaj la latina aliĝas al la 25 de la versio 0.4.0 (interfaco, README, prezenta paĝo, regularoj, vortaroj). Iliaj tradukoj estas maŝintradukoj ankoraŭ ne reviziitaj de denaskaj parolantoj (plej malalta fido: la latina, plus rue, rmy, crh, yi; modera: hy, sq).
- **Kunpakitaj Hunspell-vortaroj por ĉiuj 27 lingvoj** (30 vortarodosieroj: en-GB, pt-PT kaj la serba en latina skribo estas variantoj). Antaŭe nur ro, en, fr, es kaj pt estis kunpakitaj. Ĉiu vortaro konservas sian propran permesilon, listigitan kun versio, dato de la fonto kaj SHA-256 en `dict/LICENSES.md` kaj `dict/meta.json`; pluraj estas nur-GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) kaj liveriĝas sub GPL, ne sub MIT.
- **Partaj vortlistoj** konstruitaj de la projekto el liberaj fontoj por la krimea tatara, la rusina kaj la romaa (kovro ĉirkaŭ 92–94% de teksto el la sama fako, 44–67% de teknika teksto). Literumado per ili estas **defaŭlte malŝaltita**; opcio ŝaltas ĝin kaj montras nur diskretajn sugestojn.
- Propraj regularoj por ĉiuj 27 lingvoj (ĉirkaŭ 270 lingvospecifaj regulobjektoj plus 12 komunaj kaj 2 stilaj kontroloj); la germana kaj itala regularoj kreskis de manplena al 13 kaj 11 reguloj. Registro estas generata per `npm run rules`.
- **Vortara importo el ZIP** (`.zip`, `.oxt`, `.xpi`) enhavanta ĝuste unu `.aff` kaj unu `.dic`, krom la dosiera paro; legata de minimuma enkonstruita ZIP-legilo, nenio estas skribata al disko.
- Lingvodetekto vastigita al ĉiuj 27 lingvoj, kun taksa aro de mallongaj fragmentoj.
- Dokumentaro refreŝigita: README-tabelo generata el `dict/meta.json`, `docs/COMPARISON.md` ĝisdatigita, lingvobretoj en ĉiu tradukita dokumento (`node scripts/doc-bars.mjs`).

### Ŝanĝite
- Vortaroj estas ŝargataj maldiligente, ĉe la unua uzo de lingvo, kaj en memoro restas maksimume kvar (LRU, kun protekto por lastatempe uzitaj kaj severa limo), tiel ke dokumento en pluraj lingvoj ne reŝargas ilin ĉe ĉiu alineo. La pakaĵo kreskis de ĉirkaŭ 3 MB al ĉirkaŭ 37 MB zipita.
- Hunspell-motoro: homonimaj eroj konservas siajn proprajn flagojn, kombinoj de prefikso plus sufikso, cirkumfiksoj, kunmetaĵoj en polinoma tempo, grekaj majuskloj sen tonoso, turklingvaj sufiksoj kun apostrofo, nedevigaj makronoj en la latina, ekvivalentaj jida literumoj.

### Riparite
- Lingva regulo, kiu proponas anstataŭon por la sama amplekso, nun venkas super la ĝenerala literuma alarmo; ŝanĝo nur de majuskleco ne plu estas proponata kiel sekura korekto (neniam en la germana, kie majuskloj distingas substantivojn).
- Literumado kontrolas nur vortojn skribitajn en la skribsistemo de la lingvo de la alineo; streketaj kunmetaĵoj raportas nur la nekonatajn partojn.
- Reguloj: riparitaj falsaj pozitivoj kaj falsaj negativoj en pluraj komunaj reguloj kaj en la germanaj kaj italaj reguloj.

### Konataj mankoj
- Ĉiuj tradukoj de la interfaco kaj de la dokumentoj estas nereviziitaj maŝintradukoj; la angla teksto superregas.
- Taksaj aroj estas verkitaj de la aŭtoro; neniu sendependa komparnormo. Regularoj estas malgrandaj en plej multaj lingvoj.
- Firefox estas kontrolita per linter, ne rulata; Safari netestita. Partaj vortlistoj produktas pli da falsaj alarmoj kiam ŝaltitaj.

## 0.4.1 — 2026-11-28
### Riparite
- Substrekoj kaj la ŝvebkarto estis ŝovitaj je la interna marĝeno de la kampo en `<input>`-elementoj en Chrome 159, kiu por enigkampoj raportas la enhavkeston (ne la keston kun marĝeno) per `clientLeft`/`clientWidth`. La kampa kesto nun estas derivata per maniero funkcianta kun ambaŭ konduto. Trovita per rulado de la Chromium-revizio en pli nova foliumilo en CI.
- Testaro: subpiksela (LCD) glatigo de teksto lasis ruĝetajn randojn, kiujn la pikselaj kontroloj kalkulis kiel substrekojn ĉe la CI-rulilo; la revizio nun malŝaltas ĝin kaj denove estas blokanta en CI. Ekrankopioj de fiaskoj kaj geometriaj diagnozoj estas konservataj.

## 0.4.0 — 2026-11-27
### Aldonite
- Interfaco, README kaj prezenta paĝo en **25 lingvoj**: la 8 kernaj plus la lingvoj de la naciaj malplimultoj de Rumanio (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). La 17 novaj estas maŝintradukoj ankoraŭ ne reviziitaj de denaskaj parolantoj (plej malalta fido: rue, rmy, crh, yi; modera: hy, sq). Metadatenoj de vendejoj (`_locales`) nur por lokaĵaroj akceptataj de la vendejoj de foliumiloj. La jida estas aranĝata dekstren-maldekstren.
- Klavara aliro: `Alt+Shift+Space` malfermas sugestojn ĉe la kursoro, `Alt+Shift+M` malfermas la menuon de la kampo; fokusa kaptilo, Esc, restaŭro de fokuso, lokalizitaj ARIA-etikedoj.
- `npm run eval`: precizeco/revoko/F1 laŭ lingvo kaj laŭ regulo sur etikedita aro verkita de la aŭtoro (ne sendependa), falsaj alarmoj po 1000 vortoj sur ĝustaj korpusoj verkitaj de la aŭtoro, indico de lingvodetekto.
- La prezenta paĝo nun estas muntata el `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); interfacaj ĉenoj loĝas en `extension/i18n/*.js`.

### Riparite (dua kontraŭula revizio)
- Motoro: kvadrata tempo ĉe enigoj de 1 MB (frazdividado, rigardo ĉirkaŭ vortoj, RO_SA): de pli ol 120 s al malpli ol 4 s; severa tempa buĝeto.
- Hunspell: senfina buklo ĉe `REP ^`/`$`, eksponentaj kunmetaĵoj, malrapidaj francaj sugestoj (~1,2 s al ~0,2 s); misformitaj/BOM/CRLF/UTF-16/malnovkodaj vortaroj ŝargiĝas kun avertoj anstataŭ ĵeti escepton.
- Reguloj: falsaj pozitivoj/negativoj en EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; propraj nomoj kaj fremdlingvaj citaĵoj ne plu levas literumajn alarmojn; tri ne-idempotentaj kazoj de `fixAll`.
- Lingvodetekto ĉe mallongaj fragmentoj (3–50 vortoj): de 76,9% al 97,5% sur la aro de la aŭtoro.
- Kaŝmemoro: kolizioj de subskriboj, malfreŝaj rezultoj post malvalidigo, venenado de misfunkcianta vortaro; opcioj estas sanigataj; nesekuraj (ReDoS) uzantaj reguloj estas rifuzataj en la motoro kaj en la etendaĵo, kun lokalizita mesaĝo.
- Etendaĵo: UI nevidebla sub modala `<dialog>`/ŝprucaĵo/tutekrano (nun en la supra tavolo); mankantaj substrekoj sub strikta CSP; malĝusta geometrio sub CSS-transformoj, zomo, vertikala teksto, RTL kaj detranĉitaj ruliĝ-ujoj; IME-komponado, denaska malfaro kaj elekto protektitaj; dormanta/orfa service worker traktata (reprovo, insigno "konekto perdita").
- Privateco: pasvorta kampo ŝanĝita al teksto ("montri pasvorton") restas ekskludita; detekto de sentemaj kampoj uzas `type`/`autocomplete`/`inputmode` anstataŭ larĝa nomregulesprimo; reta protokolo montras 0 eksterajn petojn de la etendaĵo.
- Alirebleco: paletro kun AA-kontrasto, riparoj de forced-colors, stato "Kontrolante…".

### Konataj mankoj
- Motoraj mesaĝoj (klarigoj de reguloj) estas lokalizitaj nur en la kontrolata lingvo/angla, ne en la 25 interfacaj lingvoj.
- Taksaj aroj estas verkitaj de la aŭtoro; neniu sendependa komparnormo. Neniu literumkontrolo por la hungara aŭ aliaj malplimultaj lingvoj: traduki la interfacon ne aldonas vortaron.
- Firefox estas kontrolita per linter, ne rulata; Safari netestita. Turnita contenteditable ne havas substrekojn; etaj iframe detranĉas la karton.

## 0.3.0 — 2026-11-18
- Kontraŭula revizio de la motoro, reguloj kaj etendaĵo.
- Aldonita `docs/COMPARISON.md`: kontraŭula, fontoj-bazita komparo kun la alternativoj (nekontrolitaj faktoj estas markitaj).
- Interfaco havebla en 8 lingvoj: ro, en, fr, it, es, pt, de, hu.
- Dokumentaro en 8 lingvoj (README.md plus README.ro/fr/it/es/pt/de/hu.md); la README nun ĝuste diras, ke ro, en, fr, es kaj pt havas dediĉitajn regularojn kaj de kaj it minimumajn.
- Hungara: nur interfaco, ankoraŭ sen literumkontrolo kaj sen reguloj (malkaŝe dirite en la dokumentaro).
- Aldonita prezenta paĝo.
- Licenca linio ĝisdatigita al "Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)".

### Riparite
- Motoro: kvadrata tokenigilo sur longaj vicoj (4,7 s -> 47 ms), katastrofa retrokalkulo en SENTENCE_CAPITAL kaj RO_VIRGULA_DAR, O(n^2) solvo de superkovroj, limo de kongruoj por alineo, binara serĉo en protektitaj amplekoj.
- Motoro: rezulta kaŝmemoro nun estas ŝlosita laŭ la tuta persona vortaro.
- Etendaĵo: koruptitaj konservitaj agordoj estas sanigataj; nesekuraj/ReDoS uzantaj regex-reguloj estas rifuzataj; vortara importo toleras nekonatajn kodadojn (cp1250 ktp.).
- UI: aldonitaj la itala, portugala, germana kaj hungara (8 lingvoj), lokalizita nomo/priskribo de la etendaĵo (_locales).
- Konataj mankoj: nur-klavara navigado de karto/panelo, IME, relokigo en nestitaj ruliĝoj, kelkaj aria-ĉenoj ankoraŭ nelokalizitaj; la hungara ankoraŭ ne havas literumkontrolon.

## 0.2.0 — 2026-11-18
- ro: 11 novaj reguloj (klitikoj, iar/i-ar, ia/ea, a/ai/am, niciun, "nu X, ci Y", vokativo, kunmetaĵoj).
- pt: reguloj; de kaj it: regularoj (vortaro importita de la uzanto).
- Konstrucelo por Safari (netestita) kaj macOS-workflow.

## 0.1.0 — 2026-11-18
- Clean-room motoro: propra Hunspell-analizilo, sugestoj, lingvodetekto laŭ alineo.
- Lingvoj: ro, en (US/GB), fr, es, pt (literumo); dediĉitaj reguloj por ro, en, fr, es.
- Restaŭro de diakritaĵoj (ro/fr/es/pt) kaj "Korekti ĉion".
- MV3-etendaĵo: textarea, input, contenteditable; ŝprucfenestro, agordoj, Teksta Studio.
- Persona vortaro, propraj reguloj (regex), importo de Hunspell-vortaroj, nedevige loka reformulo.
