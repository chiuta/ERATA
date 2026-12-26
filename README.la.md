# ERATA — emendator textuum sine nexu pro navigatro

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · **Latina**

Versio: 0.5.2 · Novissime renovatum: die 26 Decembris 2026

ERATA est extensio navigatri quae orthographiam, grammaticam, interpunctionem et typographiam **tota in instrumento tuo** inspicit. Nulla ratio, nullum moderatrum, nulla telemetria: textus tuus numquam e computatro tuo exit. Methodo clean-room scripta est (vide [CLEANROOM.md](CLEANROOM.md)) et sub licentia Apache-2.0 edita.

## Facultates
- Operatur in campis `textarea`, `input` et `contenteditable`, etiam in editoribus textus ornati. Lineae subductae in strato separato pinguntur et **DOM paginae numquam mutant**.
- **Lingua per singulas paragraphos agnoscitur**, ne loci alienae linguae falsos monitus excitent.
- **Lingua Dacoromanica penitus sustentatur:** ș/ț cum virgula subscripta pro cedilla, “să/sa”, “într-un”, “între 5 și 10”, virgulae ante “dar/însă”, nomina mensium litteris minusculis, pleonasmi, clitica et alia.
- **Signorum diacriticorum restitutio** (ro, fr, es, pt), ibi tantum adhibita ubi emendatio ambigua non est.
- Notae accessibiles: genera errorum forma lineae (undulata, continua, interrupta, punctata) distinguuntur, non colore solo.
- Lexicon personale, regulae regex propriae, commutatio pro singulis sitibus, optionum importatio et exportatio, cuiuslibet lexici Hunspell importatio.
- Pagina Officina textus, “Omnia emenda”, index legibilitatis, duae probationes stili (sententiae praelongae, repetitiones propinquae).
- Rescriptio optionalis per exemplar **locale** (terminus cum OpenAI congruens, in `localhost` tantum), ex praedefinito exstincta.
- Interfacies in 27 linguis: VIII fundamentales (ro, en, fr, it, es, pt, de, hu), linguae minoritatum nationalium Romaniae et, novum in 0.5.0, Esperanto et lingua Latina. Lingua interfaciei a lingua probata non pendet.

Compendia clavium: `Alt+Shift+F` omnia in campo activo emendat, `Alt+Shift+E` ERATA in situ praesenti accendit vel exstinguit. Claviatura: Alt+Shift+Space suggestiones · Alt+Shift+M index · Esc claudere.

## Omnes optiones et facultates
Quidquid statui aut adhiberi potest, uno loco.

- **Genera inspectionis.** Orthographia, grammatica, interpunctio, typographia et stilus separatim accendi vel exstingui possunt.
- **Linguae.** Agnitio automatica per paragraphum, vel lingua coacta pro campo (index campi, Studium textus); lingua praestituta; varietas Anglica: US + GB, US tantum vel GB tantum.
- **Interfacies.** 27 linguae interfaciei, a lingua inspecta independentes; dispositio a dextra ad sinistram pro lingua Iidica.
- **Monita stili.** Limen «sententiae longae» (15–120 verba, praestitutum 40) et monita de repetitionibus propinquis.
- **Lexicon personale et neglegere.** Verbum addere, unum monitum neglegere, regulam exstinguere (in occasionibus iterum accendere), ERATA in situ exstinguere; commutator generalis.
- **Regulae propriae.** Regulae regex tuae cum exemplari, substitutione, nuntio et lingua; exemplaria periculosa vel nimis complexa reiciuntur.
- **Lexica.** Status lexici cuiusque ex 27 linguis; lexicon Hunspell importare (.aff + .dic vel ZIP/.oxt/.xpi) et postea removere; orthographia optionalis cum indicibus verborum partialibus.
- **Omnia emenda et diacritica.** «Omnia emenda», diacriticorum restitutio (ro, fr, es, pt) et pagina Studium textus cum puncto imitandi.
- **Rescriptio localis.** Praestituto exstincta: nomen exemplaris et terminus solum in localhost; navigatrum veniam petit.
- **In campo.** Insigne in campo accensum vel exstinctum; correctorem nativum navigatri celare; campi `data-erata="off"` notati praetereuntur.
- **Tutela.** Omnes occasiones ut tabellam JSON exportare et importare.
- **Compendia.** Alt+Shift+F omnia emenda · Alt+Shift+E accende/exstingue in hoc situ · Alt+Shift+Space suggestiones · Alt+Shift+M index · Esc claudere.
- **Accessibilitas.** Notae forma lineae differunt; interfacies thema obscurum, contrastum altum, colores coactos et motum reductum systematis sequitur; clavibus regi potest; emendationes lectoribus tabulae nuntiantur.

## Linguae sustentatae — quid re vera adsit
Ab 0.5.0 quaeque ex 27 linguis lexicon insitum habet, sed qualitas, aetas et licentia valde differunt. Tabula ex `dict/meta.json` gignitur (fons veritatis, cum `dict/LICENSES.md`); „Regulae“ obiecta-regulas linguae propria numerant.

| Lingua | Orthographia | Versio lexici | Dies in fonte | Licentia adhibita | Qualitas | Regulae |
|---|---|---|---|---|---|---|
| English (en) | insita | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | plena | 5 |
| Română (ro) | insita | 3.3.10 | 2026-07-27 | MPL-1.1 | plena | 18 |
| Français (fr) | insita | 7.7 | 2026-07-04 | MPL-2.0 | plena | 5 |
| Italiano (it) | insita | 5.1.1 | 2022-11-11 | GPL-3.0 | plena | 11 |
| Español (es) | insita | 2.9 | 2025-02-13 | MPL-1.1 | plena | 3 |
| Português (pt) | insita | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | plena | 2 |
| Deutsch (de) | insita | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | plena | 13 |
| Magyar (hu) | insita | 1.9 | 2025-12-16 | MPL-2.0 | plena | 12 |
| Українська (uk) | insita | 6.7.5 | 2026-02-25 | MPL-1.1 | plena | 15 |
| Türkçe (tr) | insita | 1.1.1 | 2023-12-30 | MPL-2.0 | plena | 13 |
| Qırımtatarca (crh) | insita, ex condicione deactivata | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | index verborum | 6 |
| Русский (ru) | insita | 1.0.9 | 2026-08-19 | MPL-2.0 | plena | 15 |
| Српски (sr) | insita | 2019-04 | 2019-04-20 | MPL-2.0 | plena | 13 |
| Slovenčina (sk) | insita | 2.4.8 | 2024-09-13 | MPL-1.1 | plena | 11 |
| Български (bg) | insita | 4.x | 2018-06-29 | GPL-2.0 | plena | 14 |
| Hrvatski (hr) | insita | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | plena | 12 |
| Ελληνικά (el) | insita | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | plena | 12 |
| ייִדיש (yi) | insita | 9f537e5 | 2017-05-11 | GPL-3.0 | plena | 6 |
| Čeština (cs) | insita | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | plena | 13 |
| Polski (pl) | insita | 20260511 | 2026-06-10 | MPL-1.1 | plena | 11 |
| Հայերեն (hy) | insita | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | plena | 13 |
| Русиньскый (rue) | insita, ex condicione deactivata | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | index verborum | 6 |
| Shqip (sq) | insita | 1.26.11 | 2026-11-06 | GPL-3.0 | plena | 9 |
| Македонски (mk) | insita | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | plena | 10 |
| Romani (rmy) | insita, ex condicione deactivata | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | index verborum | 5 |
| Esperanto (eo) | insita | 2021-04 | 2021-04-11 | GPL-2.0 | plena | 11 |
| Latina (la) | insita | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | plena | 5 |

- **Qualitas.** *Plena* verum lexicon Hunspell significat. *Index verborum* (crh, rmy, rue) index partialis est, quem hoc inceptum ex fontibus liberis construxit: circiter 92–94 % textus eiusdem argumenti tegit, sed 44–67 % tantum textus technici. Orthographia pro his tribus **ex condicione deactivata est**; si eam in optionibus activas, indicia modesta tantum ostendit, cum pluribus falsis monitis.
- **Licentiae.** Lexica sunt data tertiarum partium sub propriis licentiis, non sub Apache-2.0. Nonnulla GPL tantum sunt (de, it, cs, bg, mk, eo, la, sq, yi, crh) et sub GPL traduntur, inmutata praeter transcriptionem in UTF-8; ubi auctores plures licentias offerunt, columna eam ostendit sub qua ERATA ea redistribuit. Singula: [dict/LICENSES.md](dict/LICENSES.md). De hr, fasciculus fontis tantum «LGPL/SISSL» dicit, itaque versio LGPL (2.1) ibi non specificatur.
- **Regulae.** Omnis lingua etiam 12 regulas communes et 2 probationes styli accipit. Numeri obiecta-regulas numerant (multa plura exempla coniungunt) et nihil de correctione dicunt; Romanica profundissima est, dum en, es, pt, fr, la et rmy paucas tantum habent.
- Quodlibet aliud lexicon Hunspell importari potest ut par `.aff` + `.dic` aut ut fasciculus ZIP/`.oxt`/`.xpi` cum uno pari; detector linguae solas 27 linguas supra scriptas novit. Plurimum quattuor lexica in memoria manent (LRU); fasciculus compressus circiter 37 MB pendit.

## Versiones
Interfacies, hoc README et pagina praesentationis in 27 linguis exstant. Octo ex eis (ro, en, fr, it, es, pt, de, hu) sunt linguae fundamentales incepti; septendecim in 0.4.0 additae sunt et duae (Esperanto et Latina) in 0.5.0. **Translatio automatica, nondum a loquente nativo recognita. Emendationes grate accipiuntur: https://github.com/chiuta/ERATA/issues** Minima fiducia: Rusinica, Romani, Tatarica Crimaea, Iudaeogermanica et Latina; mediocris: Armeniaca et Albanica. Documenta in `docs/l10n/` quoque automatice translata sunt, et textus Anglicus praevalet. Interfaciem vertere orthographiae probationem non addit: tabulam supra vide ut sciatur quid reapse probetur.

## Secretum
Omnis inspectio intra extensionem fit. Nullum est moderatrum ERATA, nulla ratio, nulla telemetria, nulla analytica, neque extensio ullam retis permissionem petit. Una exceptio est rescriptio localis, optionalis et ex praedefinito exstincta, quae unam sententiam ad terminum in `localhost`/`127.0.0.1` a te electum mittere potest. Optiones, lexicon personale et lexica importata in `storage.local` et IndexedDB in instrumento tuo manent. Campi tesserae, cursus electronici et chartae, necnon campi nota `data-erata="off"` signati, praetermittuntur. Praeterea globulus „Novam versionem quaere” in fenestella indicem editionum ab `api.github.com` petit, tantum cum eum premis: tum GitHub inscriptionem IP tuam videt, neque textus tuus mittitur. Singula: [PRIVACY.md](PRIVACY.md).

## Institutio
ERATA interim e fontibus construitur.
```bash
npm i && npm run dicts && npm run build
```
- **Requisita:** navigatra in Chromium fundata (Chrome, Edge, Opera) versionis 120 vel recentioris; Firefox 142 vel recentior; Safari 17 vel recentior (non probatum).
- **Chrome / Edge / Opera:** aperi `chrome://extensions`, modum elaboratorum (Developer mode) accende, elige “Load unpacked” et selige `dist/chrome`.
- **Firefox:** aperi `about:debugging`, elige “Load Temporary Add-on” et selige `dist/firefox/manifest.json`.
- **Safari (per Xcode, in macOS tantum):** `xcrun safari-web-extension-converter dist/safari`, deinde inceptum Xcode generatum construe et age. Versio Safari ab auctore **probata non est**; vide [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA nihil continet neque derivat e codice, regulis (XML/Java), datis aut nuntiorum textibus LanguageTool vel ullius alterius emendatoris. Resolutor Hunspell, regulae, linguarum agnitor et algorithmi suggestionum ab integro scripti sunt ex publicis formarum descriptionibus et communi grammaticae typographiaeque scientia. Lexica inclusa incepta Hunspell sui iuris sunt, suis licentiis praedita ([dict/LICENSES.md](dict/LICENSES.md)). Methodus plena: [CLEANROOM.md](CLEANROOM.md).

## Comparatio cum aliis optionibus (brevis et sincera)
Expositio plena cum fontibus et cautionibus: [docs/COMPARISON.md](docs/COMPARISON.md). Res de aemulis e paginis publicis die 2026-11-18 collectae sunt; quidquid ibi *unverified* (non comprobatum) notatur, confirmatum non est.

- **LanguageTool, Grammarly, Microsoft Editor:** grammaticam in linguis maioribus multo latius tractant (LanguageTool regularum numeros in milibus pro linguis Anglica, Francogallica, Theodisca, Hispanica et Lusitana divulgat), praeterea facultates claritatis et rescriptionis, Google Docs et telephona mobilia praebent. Textum ex praedefinito ad nubes venditorum mittunt. ERATA id non facit.
- **Harper:** item omnino localis et valde activus, sed lingua Anglica tantum.
- **Orthographiae inspectio navigatro insita:** in modo simplici localis, orthographia tantum, sine grammatica.
- **Vale et LTeX+:** instrumenta elaboratorum pro editoribus et linea iussorum, non extensiones navigatri.
- **Ubi ERATA utilis est:** extensio navigatri localis quae orthographiam cum regulis certis pro linguis Dacoromanica, Francogallica, Hispanica, Lusitana et Anglica coniungit, cum signorum diacriticorum restitutione, regulis propriis et lexicis importatis. Quod ad linguam Dacoromanicam attinet, fontes reperti indicant producta iam constituta comparate tenuia esse (orthographia tantum in Microsoft Editor; pagina proiecti LanguageTool nullas recentes regularum mutationes pro lingua Dacoromanica ostendit); hoc declarationes publicas refert, non mensuram comparativam.
- **Ubi vincitur:** ERATA circiter 270 obiecta-regulas linguis propria habet, per 27 linguas distributa, praeterea 12 regulas communes et 2 probationes styli (numeratio obiectorum approximata, non examinata), contra milia regularum pro qualibet lingua magna in LanguageTool; pleraeque linguae post 0.4.0 additae 5 ad 15 regulas habent et maxime orthographiae lexici nituntur. Nulla mensura praecisionis/comprehensionis in corpore independenti exstat: copias aestimationis auctor scripsit.

## Limites noti
- Multo pauciores regulae grammaticae quam in emendatoribus iam diu constitutis; nullum stratum statisticum pro erroribus qui ipsi verba vera sunt.
- Primi tantum 80 000 characteres textus campi inspiciuntur; reliqua non inspiciuntur.
- Nullum Google Docs (editor canvas), nulla versio mobilis, nulla coniunctio cum applicationibus mensalibus aut cum programmatibus textui tractando.
- Probationes automaticae navigatri in Chromium solo aguntur. Firefox `web-ext lint` superat, sed hic in navigatro actus non est. Safari probatus non est.
- Tatarica Crimaea, Rusinica et Romani indices verborum partiales tantum habent: orthographia ex condicione deactivata est et, activata, plura falsa monita dat. Cetera lexica aetate et qualitate differunt (nonnulla ex annis 2017–2019 sunt).
- Lexica GPL insita sub propriis licentiis traduntur, non sub Apache-2.0. Fasciculus compressus circiter 37 MB pendit (circiter 150 MB expansus), quia 30 lexica continet.
- Translationes interfaciei et documentorum sunt translationes automaticae non recognitae, et copias aestimationis auctor scripsit, itaque non sunt norma independens.
- Nulla recognitio accessibilitatis sui iuris.
- Inceptum novum est (primae editiones die 18 Novembris 2026 datae sunt): nondum usores habet neque famam usu comprobatam.

## Elaboratio
Requiritur Node.js >= 24.
```bash
npm i            # dependentias instituere
npm run dicts    # lexica Hunspell in dict/ transcribere
npm test         # probationes unitatum
npm run build    # dist/chrome, dist/firefox, dist/safari efficit
```
`npm run pack` insuper archiva `.zip` creat.

## Dictionaria inclusa et GPL

Dictionaria sunt data aliorum suis licentiis (non Apache-2.0); nonnulla solum sub GPL sunt. Si fasciculum iterum distribuis, has licentias servare debes. Explicatio plena et auctoritativa (Anglice): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licentia
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Vide [LICENSE](LICENSE). Lexica inclusa suas licentias servant ([dict/LICENSES.md](dict/LICENSES.md)).

## Subsidium
Si ERATA tibi utilis est, eius elaborationem adiuvare potes: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Qualitas et securitas

Vitia securitatis nuntianda: [SECURITY.md](SECURITY.md). Renovationes dependentiarum: Dependabot. Notae de statu probationum (Anglice): [README.md](README.md#quality-and-security).
