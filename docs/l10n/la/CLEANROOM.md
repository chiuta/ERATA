# ERATA — Methodus clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · **Latina**

Versio: 0.5.1 · Novissime renovatum: die 28 Novembris 2026

ERATA ab initio scripta est. Codicem, regulas (XML/Java), data vel nuntiorum textus programmatis LanguageTool aut cuiusvis alterius correctoris **neque continet neque ab eis derivata est**.

## Quid factum sit
- **Machina Hunspell** (`src/core/hunspell.js`) est nostra propria formae `.aff`/`.dic` exsecutio, ex publica formae descriptione scripta (praefixa, suffixa, signa continuationis, compositio verborum, REP, MAP, KEY, TRY, ICONV et alia).
- **Regulae** (`src/core/rules/*.js`) ex integro scriptae sunt, ex communi cognitione grammaticae, orthographiae et typographiae cuiusque linguae (grammaticae et orthographiae normativae), singulae ut functio JavaScript vel ut tabula nostra.
- **Linguae agnitio** (`src/core/langid.js`) scripturae agnitione utitur atque indicibus manu scriptis verborum functionalium et litterarum propriarum.
- **Suggestiones** (distantia Damerau–Levenshtein ponderata, variantes cum signis diacriticis, REP, verborum divisio) algorithmi nostri proprii sunt.
- **Data aestimationis** sub `test/eval/` (corpora recta, errorum collectiones notatae, fragmenta ad agnitionem) ab ipso incepto scripta sunt.

## Quid NON factum sit
- Nullus fasciculus ex repositorio LanguageTool apertus, exscriptus aut translatus est.
- Nulla regularum identificatoria, nullae nuntiorum formulae, nullae exemplorum collectiones aliorum inceptorum repetitae sunt.
- Nulla n-grammata, nulla exemplaria programmatis LanguageTool aut aliorum correctorum adhibita sunt.
- Comparatio in `docs/COMPARISON.md` solis paginis publicis productorum, documentis et paginis in tabernis applicationum nititur.

## Lexica sunt data tertiarum partium
Lexica in `dict/` posita pars codicis clean-room **non** sunt neque sub licentia Apache-2.0 programmatis ERATA **sunt**. Incepta Hunspell sui iuris sunt, quae ut fasciculi datorum separati sub licentiis suis (GPL, LGPL, MPL, BSD, MIT et aliis) traduntur, et ERATA ea analysatro suo proprio legit. `dict/LICENSES.md` pro quoque fasciculo fontem, versionem, diem editionis originalis et licentiam enumerat.

Tria lexica ut incepta Hunspell parata non exstabant et **ab hoc incepto ex fontibus liberis constructa sunt**, auctoribus nominatis: Tataricum Crimaeum (formae analysatro libero Apertium generatae necnon textus liberi), Ruthenicum et Romanicum Zingaricum (indices verborum ex opibus lexicis liberis et textibus liberis). Unumquodque lemma ex fonte citato venit; nulla verba ficta sunt. Indices verborum sunt qui linguam ex parte tantum tegunt, et scripta constructionis in `tools/dict-extra/` inveniuntur.

## Translationes
Interfacies, README, pagina praesentationis et haec documenta 27 linguis exstant. Praeter octo linguas principales, translationes sunt translationes machinales originales textuum Anglicorum ipsius incepti, neque adhuc a loquentibus nativis recognitae sunt.

## Regulae contributionum
1. Regulam ex tua ipsius linguae cognitione scribe, non alium correctorem secutus.
2. Probationes adde: sententias quas regula notare debet et sententias rectas quas notare non debet, in `test/`.
3. Si grammaticam vel lexicon normativum consuluisti, id in nuntio commissionis (commit) cita.
4. Novum lexicon licentiam liberam claram et fontem documentis confirmatum requirit.
