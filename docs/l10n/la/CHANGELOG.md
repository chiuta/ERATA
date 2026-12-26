# Index mutationum

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · **Latina**

Versio: 0.5.2 · Novissime renovatum: die 26 Decembris 2026

## 0.5.2 — 2026-12-26
### Addita
- Globulus **„Novam versionem quaere”** in fenestella, omnibus 27 linguis. Tantum cum premitur, ab `api.github.com` indicem editionum petit et dicit num recentior sit; nihil depromitur aut instituitur. Tum GitHub inscriptionem IP tuam videt. Politica securitatis contentus nunc etiam nexum ad `api.github.com` permittit, nec ad ullam aliam inscriptionem externam; nulla nova permissio.

## 0.5.1 — 2026-11-28
### Mutata
- **Auditio securitatis.** Nuntiatio inter scriptum paginae et scriptum subterraneum restricta est; politica securitatis contentus paginas extensionis claudit (nulla scripta, tabulata vel data aliena); reformulatio optionalis cum exemplari locali tantum inscriptiones http simplices `localhost` / `127.0.0.1` accipit, sine credentialibus, et redirectiones recusat; aedificatio reproducibilis est et deficit in qualibet alia vocatione retis, eval vel insertione HTML; `LICENSE` et `NOTICE` in fasciculo sunt; actiones CI ad SHA commissionum fixae sunt.
- **Licentiae lexicorum.** Pro quoque lexico notitiae licentiae traduntur; Bulgarica nunc sub GPL-2.0 distribuitur (revisio fontis fixa tantum illum textum continet; licentia triplex solis metadatis npm attestatur) et in indicem «solum GPL» ingreditur; pro Croatica README notat versionem LGPL in fonte non specificari.

### Correcta
- **Documenta, translationes et situs:** mandatum installationis pro Safari (`dist/safari`), adsertiones obsoletae vel non probatae in comparationibus, magnitudines et versiones, linea requisitorum, correctiones alphabetorum mixtorum et terminologiae in interfacie et README, textus de secreto cum permissionibus veris congruens, meta-tesserae situs, dispositio a dextra ad sinistram et exundatio in screnis parvis.
- Variae correctiones ex auditionibus machinae et extensionis.

## 0.5.0 — 2026-11-28
### Addita
- **27 linguae**: Esperanto et Latina ad 25 versionis 0.4.0 accedunt (interfacies, README, pagina praesentationis, fasciculi regularum, dictionaria). Eorum translationes sunt translationes automaticae a locutoribus nativis nondum recognitae (fiducia infima: Latina, item rue, rmy, crh, yi; mediocris: hy, sq).
- **Dictionaria Hunspell inclusa pro omnibus 27 linguis** (30 tabulae dictionariorum: en-GB, pt-PT et Serbica litteris Latinis variantes sunt). Antea tantum ro, en, fr, es et pt includebantur. Quodque dictionarium licentiam suam servat, cum versione, die fontis et SHA-256 in `dict/LICENSES.md` et `dict/meta.json` recensitam; aliqua sunt GPL tantum (de, it, cs, bg, mk, eo, la, sq, yi, crh) et sub GPL, non sub MIT, distribuuntur.
- **Indices verborum partiales** a proiecto ex fontibus liberis constructi pro lingua Tatarica Crimaea, Ruthenica et Romani (tegmen circiter 92–94% textus eiusdem campi, 44–67% textus technici). Orthographia cum eis **ex defectu exstincta est**; optio eam accendit et indicia tantum modesta ostendit.
- Fasciculi regularum proprii pro omnibus 27 linguis (circiter 270 obiecta regularum linguae propria et 12 communia et 2 probationes styli); fasciculi Germanicus et Italicus ex paucis ad 13 et 11 regulas creverunt. Registrum per `npm run rules` generatur.
- **Dictionarii importatio ex ZIP** (`.zip`, `.oxt`, `.xpi`) unum tantum `.aff` et unum `.dic` continente, praeter par tabularum; a lectore ZIP minimo inclusu legitur, nihil in discum scribitur.
- Detectio linguae ad omnes 27 linguas extensa, cum copia aestimationis fragmentorum brevium.
- Documenta renovata: tabula README ex `dict/meta.json` generata, `docs/COMPARISON.md` ad diem perductum, vittae linguarum in omni documento translato (`node scripts/doc-bars.mjs`).

### Mutata
- Dictionaria pigre onerantur, primo linguae usu, et in memoria plurima quattuor manent (LRU, cum protectione recenter usorum et termino duro), ut documentum in pluribus linguis ea non iterum in quoque paragrapho oneret. Fasciculus a circiter 3 MB ad circiter 37 MB compressus crevit.
- Machina Hunspell: lemmata homonyma vexilla sua servant, compositiones praefixi et suffixi, circumfixa, composita in tempore polynomiali, litterae maiusculae Graecae sine tono, suffixa Turcica cum apostropho, macra facultativa in Latina, orthographiae Yiddicae aequivalentes.

### Correcta
- Regula linguae quae eiusdem spatii substitutionem proponit nunc generali orthographiae signo praevalet; mutatio solius maiusculae iam non ut correctio secura offertur (numquam in Germanica, ubi maiusculae nomina distinguunt).
- Orthographia verba tantum scripta in scriptura linguae paragraphi probat; composita cum hyphene partes ignotas tantum nuntiant.
- Regulae: falsa positiva et falsa negativa in pluribus regulis communibus et in regulis Germanicis et Italicis correcta.

### Lacunae notae
- Omnes translationes interfaciei et documentorum sunt translationes automaticae non recognitae; textus Anglicus praevalet.
- Copiae aestimationis ab auctore scriptae sunt; nulla comparatio independens. Fasciculi regularum in plerisque linguis parvi sunt.
- Firefox linteo probatur, non curritur; Safari non probatum. Indices verborum partiales, cum accensi sunt, plura falsa signa producunt.

## 0.4.1 — 2026-11-28
### Correcta
- Subductiones et tabella supervolitans in elementis `<input>` in Chrome 159 spatio interno campi translatae erant, quia Chrome pro inputs per `clientLeft`/`clientWidth` capsam contentus (non capsam cum spatio interno) refert. Capsa campi nunc modo derivatur qui cum utroque more operatur. Inventum currendo auditionem Chromium in navigatro recentiore in CI.
- Series probationum: levigatio textus subpixelaris (LCD) fimbrias rubentes relinquebat quas probationes pixelorum in cursore CI ut subductiones numerabant; auditio nunc eam exstinguit et in CI rursus impedit. Imagines defectuum et diagnoses geometriae servantur.

## 0.4.0 — 2026-11-27
### Addita
- Interfacies, README et pagina praesentationis in **25 linguis**: 8 nucleares et linguae minoritatum nationalium Romaniae (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Novae 17 sunt translationes automaticae a locutoribus nativis nondum recognitae (fiducia infima: rue, rmy, crh, yi; mediocris: hy, sq). Metadata tabernarum (`_locales`) tantum pro locis quae tabernae navigatrorum accipiunt. Yiddica a dextra ad sinistram disponitur.
- Aditus per claviaturam: `Alt+Shift+Space` suggestiones ad cursorem aperit, `Alt+Shift+M` menu campi aperit; captura focus, Esc, restitutio focus, tituli ARIA localizati.
- `npm run eval`: praecisio/revocatio/F1 per linguam et per regulam in copia notata ab auctore scripta (non independenti), falsa signa per 1000 verba in corporibus rectis ab auctore scriptis, ratio detectionis linguae.
- Pagina praesentationis nunc ex `docs/index.src.html` + `docs/i18n/*.js` componitur (`npm run site`); catenae interfaciei in `extension/i18n/*.js` sunt.

### Correcta (secunda auditio adversaria)
- Machina: tempus quadraticum in inputs 1 MB (divisio sententiarum, circumspectio verborum, RO_SA): ex plus quam 120 s ad minus quam 4 s; tempus durum praefinitum.
- Hunspell: ansa infinita in `REP ^`/`$`, composita exponentialia, suggestiones Gallicae tardae (~1,2 s ad ~0,2 s); dictionaria deformata/BOM/CRLF/UTF-16/antiquo codice cum monitis onerantur, non exceptionem iaciunt.
- Regulae: falsa positiva/negativa in EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; nomina propria et citationes alienae linguae non iam signa orthographiae movent; tres casus non idempotentes `fixAll`.
- Detectio linguae in fragmentis brevibus (3–50 verba): ex 76,9% ad 97,5% in copia auctoris.
- Cella: collisiones signaturarum, eventus obsoleti post invalidationem, venenatio ab dictionario vitioso; optiones purgantur; regulae usoris periculosae (ReDoS) in machina et in extensione repudiantur, cum nuntio localizato.
- Extensio: UI invisibilis sub `<dialog>` modali/popover/pleno schermo (nunc in strato summo); subductiones sub CSP stricto deficientes; geometria falsa sub transformationibus CSS, magnificatione, textu verticali, RTL et contentoribus volutationis praecisis; compositio IME, retractatio nativa et selectio protectae; service worker dormiens/orbus tractatur (iteratio, insigne "nexus amissus").
- Secretum: campus tesserae in textum mutatus ("tesseram ostende") exclusus manet; detectio camporum sensibilium `type`/`autocomplete`/`inputmode` adhibet pro lata expressione nominis; acta retis 0 petitiones externas ab extensione monstrant.
- Accessibilitas: palette cum contrastu AA, correctiones forced-colors, status "Probatur…".

### Lacunae notae
- Nuntii machinae (explicationes regularum) tantum in lingua probata/Anglica localizati sunt, non in 25 linguis interfaciei.
- Copiae aestimationis ab auctore scriptae sunt; nulla comparatio independens. Nulla orthographiae probatio pro Hungarica aliisve linguis minoritatum: interfaciem vertere dictionarium non addit.
- Firefox linteo probatur, non curritur; Safari non probatum. Contenteditable rotatum subductiones non habet; iframe minuti tabellam praecidunt.

## 0.3.0 — 2026-11-18
- Auditio adversaria machinae, regularum et extensionis.
- Additum `docs/COMPARISON.md`: comparatio adversaria, ex fontibus, cum alternativis (facta non verificata notantur).
- Interfacies in 8 linguis praesto est: ro, en, fr, it, es, pt, de, hu.
- Documenta in 8 linguis (README.md et README.ro/fr/it/es/pt/de/hu.md); README nunc accurate dicit ro, en, fr, es et pt fasciculos regularum dedicatos habere, de et it minimos.
- Hungarica: interfacies tantum, nondum orthographiae probatio nec regulae (aperte in documentis dictum).
- Pagina praesentationis addita.
- Linea licentiae ad "Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)" renovata.

### Correcta
- Machina: tokenizator quadraticus in seriebus longis (4,7 s -> 47 ms), backtracking catastrophicum in SENTENCE_CAPITAL et RO_VIRGULA_DAR, resolutio superpositionum O(n^2), terminus congruentiarum per paragraphum, quaestio binaria in spatiis protectis.
- Machina: cella eventuum nunc tota dictionario personali clavem habet.
- Extensio: configurationes servatae corruptae purgantur; regulae regex usoris periculosae/ReDoS repudiantur; dictionarii importatio codices ignotos (cp1250 etc.) tolerat.
- UI: Italica, Lusitana, Germanica et Hungarica additae (8 linguae), nomen/descriptio extensionis localizata (_locales).
- Lacunae notae: navigatio tabellae/tabulae sola claviatura, IME, repositio in volutatione nidificata, aliquae catenae aria nondum localizatae; Hungarica nondum orthographiae probationem habet.

## 0.2.0 — 2026-11-18
- ro: 11 regulae novae (clitica, iar/i-ar, ia/ea, a/ai/am, niciun, "nu X, ci Y", vocativus, composita).
- pt: regulae; de et it: fasciculi regularum (dictionarium ab usore importatum).
- Scopus aedificationis pro Safari (non probatus) et workflow macOS.

## 0.1.0 — 2026-11-18
- Machina clean-room: parser Hunspell proprius, suggestiones, detectio linguae per paragraphum.
- Linguae: ro, en (US/GB), fr, es, pt (orthographia); regulae dedicatae pro ro, en, fr, es.
- Restitutio diacriticorum (ro/fr/es/pt) et "Corrige omnia".
- Extensio MV3: textarea, input, contenteditable; popup, configurationes, Studium textus.
- Dictionarium personale, regulae propriae (regex), importatio dictionariorum Hunspell, reformulatio localis facultativa.
