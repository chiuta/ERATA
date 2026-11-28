# Dicționare incluse / Bundled dictionaries

Fișierele `.aff`/`.dic` din acest dosar sunt **date terțe**: dicționare Hunspell ale unor proiecte independente.
Ele NU sunt sub licența MIT a codului ERATA; fiecare rămâne sub licența (licențele) autorilor săi, listate mai jos.
ERATA doar le citește, nemodificate (transcodate la UTF-8 unde era cazul), cu un parser propriu (src/core/hunspell.js);
programul și dicționarele sunt lucrări separate, distribuite împreună (simplă agregare).
Unde autorii oferă mai multe licențe la alegere, coloana „Folosită” arată licența sub care ERATA redistribuie fișierul.
Dicționarele oferite numai sub GPL (de, it, cs, mk și, dacă există, cele din dict-extra) rămân sub GPL; sursa lor
completă este chiar perechea .aff/.dic livrată, iar originea exactă (commit/versiune) este în tabel.

The `.aff`/`.dic` files are third-party data under their own licences (table below), not under ERATA's MIT licence.
GPL-only dictionaries stay under the GPL; their complete source is the shipped .aff/.dic pair.

| Fișiere | Limbă | Sursă (fixată) | Versiune | Actualizat în amonte | Licență (autori) | Folosită | Tip |
|---|---|---|---|---|---|---|---|
| ro.aff, ro.dic | Română | LibreOffice/dictionaries@79195b017e ro/ (Rospell) | 3.3.10 | 2026-07-27 | GPL-2.0 OR LGPL-2.1 OR MPL-1.1 | MPL-1.1 | complet |
| en.aff, en.dic | English (US) | LibreOffice/dictionaries@79195b017e en/en_US (SCOWL) | 2020.12.07 | 2021-05-12 | MIT AND BSD (SCOWL) | MIT AND BSD | complet |
| en-GB.aff, en-GB.dic | English (GB) | LibreOffice/dictionaries@79195b017e en/en_GB (Marco A.G. Pinto) | 2025-03 (3.2.x) | 2025-03-31 | LGPL-3.0 | LGPL-3.0 | complet |
| fr.aff, fr.dic | Français | LibreOffice/dictionaries@79195b017e fr_FR/ (Grammalecte, « classique ») | 7.7 | 2026-07-04 | MPL-2.0 | MPL-2.0 | complet |
| es.aff, es.dic | Español | LibreOffice/dictionaries@79195b017e es/es_ES (RLA-ES) | 2.9 | 2025-02-13 | GPL-3.0 OR LGPL-3.0 OR MPL-1.1 | MPL-1.1 | complet |
| pt.aff, pt.dic | Português (Brasil) | LibreOffice/dictionaries@79195b017e pt_BR/ (VERO) | 3.2 (2021-11) | 2021-11-12 | LGPL-3.0 OR MPL-2.0 | MPL-2.0 | complet |
| pt-PT.aff, pt-PT.dic | Português (Portugal) | LibreOffice/dictionaries@79195b017e pt_PT/ (Projecto Natura, U. Minho) | 2025-10 | 2025-10-23 | GPL-2.0 OR LGPL-2.1 OR MPL-1.1 | MPL-1.1 | complet |
| de.aff, de.dic | Deutsch | LibreOffice/dictionaries@79195b017e de/de_DE_frami (igerman98 + frami) | 2017-01-12 + completări 2024 | 2024-12-09 | GPL-2.0 OR GPL-3.0 | GPL-3.0 | complet |
| it.aff, it.dic | Italiano | LibreOffice/dictionaries@79195b017e it_IT/ (LibreItalia) | 5.1.1 | 2022-11-11 | GPL-3.0 | GPL-3.0 | complet |
| hu.aff, hu.dic | Magyar | LibreOffice/dictionaries@79195b017e hu_HU/ (Magyar Ispell, Németh L.) | 1.9 | 2025-12-16 | LGPL-3.0 OR MPL-2.0 | MPL-2.0 | complet |
| tr.aff, tr.dic | Türkçe | tdd-ai/hunspell-tr@7302eca5f3 (Turkish Data Depository) | 1.1.1 | 2023-12-30 | MPL-2.0 | MPL-2.0 | complet |
| ru.aff, ru.dic | Русский | Goudron/ru-spelling-dictionary@69a18ae079 | 1.0.9 | 2026-08-19 | MPL-2.0 | MPL-2.0 | complet |
| sr.aff, sr.dic | Српски (ћирилица) | LibreOffice/dictionaries@79195b017e sr/ (Milutin Smiljanić) | 2019-04 | 2019-04-20 | LGPL-3.0 OR MPL-2.0 OR GPL-3.0 | MPL-2.0 | complet |
| sr-latn.aff, sr-latn.dic | Srpski (latinica) | LibreOffice/dictionaries@79195b017e sr/ (Milutin Smiljanić) | 2019-04 | 2019-04-20 | LGPL-3.0 OR MPL-2.0 OR GPL-3.0 | MPL-2.0 | complet |
| sk.aff, sk.dic | Slovenčina | LibreOffice/dictionaries@79195b017e sk_SK/ (sk-spell) | 2.4.8 | 2024-09-13 | GPL-2.0 OR LGPL-2.1 OR MPL-1.1 | MPL-1.1 | complet |
| bg.aff, bg.dic | Български | LibreOffice/dictionaries@79195b017e bg_BG/ (bgoffice) | 4.x | 2018-06-29 | GPL-2.0 OR LGPL-2.1 OR MPL-1.1 | MPL-1.1 | complet |
| el.aff, el.dic | Ελληνικά | npm dictionary-el (wooorm/dictionaries; elspell) | dictionary-el@4.0.0 | 2019-05-05 | GPL-2.0 OR LGPL-2.1 OR MPL-1.1 | MPL-1.1 | complet |
| hr.aff, hr.dic | Hrvatski | npm dictionary-hr (wooorm/dictionaries; krunose/hr-hunspell) | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 OR SISSL | LGPL-2.1 | complet |
| pl.aff, pl.dic | Polski | LibreOffice/dictionaries@79195b017e pl_PL/ (sjp.pl) | 20260511 | 2026-06-10 | GPL-2.0 OR LGPL-2.1 OR MPL-1.1 OR Apache-2.0 OR CC-BY-4.0 | MPL-1.1 | complet |
| hy.aff, hy.dic | Հայերեն | npm dictionary-hy (wooorm/dictionaries; hyspell) | dictionary-hy@2.0.0 | 2022-02-05 | GPL-2.0 OR LGPL-2.1 OR MPL-1.1 | MPL-1.1 | complet |
| uk.aff, uk.dic | Українська | LibreOffice/dictionaries@79195b017e uk_UA/ (brown-uk/dict_uk) | 6.7.5 | 2026-02-25 | MPL-1.1 | MPL-1.1 | complet |
| cs.aff, cs.dic | Čeština | npm dictionary-cs (wooorm/dictionaries; Czech-Hunspell) | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | GPL-2.0 | complet |
| mk.aff, mk.dic | Македонски | npm dictionary-mk (wooorm/dictionaries) | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | GPL-3.0 | complet |
| eo.aff, eo.dic | Esperanto | LibreOffice/dictionaries@79195b017e eo/ (Esperantilo) | 2021-04 | 2021-04-11 | GPL-2.0-or-later | GPL-2.0 | complet |
| la.aff, la.dic | Latina | npm dictionary-la (wooorm/dictionaries; Karl Zeiler, Latin spelling dictionary) | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | GPL-2.0 | complet |
| crh.aff, crh.dic | Qırımtatarca (latin) | listă construită cu analizorul apertium/apertium-crh@10156a7f60 din texte și liste libere (Firefox l10n, MediaWiki, Tatoeba, Wikipedia, Wikționar, fineweb-2) | construit 2026-11-28 | 2026-11-28 | GPL-3.0 (derivat din apertium-crh; surse de text: MPL-2.0, GPL-2.0-or-later, CC BY 2.0 FR, CC BY-SA 3.0/4.0, Apache-2.0) | GPL-3.0 (derivat din apertium-crh; surse de text: MPL-2.0, GPL-2.0-or-later, CC BY 2.0 FR, CC BY-SA 3.0/4.0, Apache-2.0) (text: licenses/crh.txt) | listă de cuvinte, acoperire parțială (92,1 % pe text din același domeniu; 43,6–67 % pe text tehnic); detalii: licenses/crh-SOURCE.md |
| rmy.aff, rmy.dic | Romani | listă construită din unicode-org/unilex rom, fineweb-2, Wikționar, MediaWiki, Wikipedia, Tatoeba | construit 2026-11-28 | 2026-11-28 | Unicode-DFS-2016 + Apache-2.0 + CC BY-SA 3.0/4.0 + GPL-2.0-or-later + CC BY 2.0 FR (agregat; vezi SOURCE) | Unicode-DFS-2016 + Apache-2.0 + CC BY-SA 3.0/4.0 + GPL-2.0-or-later + CC BY 2.0 FR (agregat; vezi SOURCE) (text: licenses/rmy.txt) | listă de cuvinte, acoperire parțială (93,6 % pe propoziții din același domeniu; 43,6 % pe text tehnic); detalii: licenses/rmy-SOURCE.md |
| rue.aff, rue.dic | Русиньскый | listă construită din lemkotools.rue.lemko 0.3.0 (keymanapp/lexical-models@1935a2e538), MediaWiki, Wikipedia, Wikționar, fineweb-2 | construit 2026-11-28 | 2026-11-28 | MIT + GPL-2.0-or-later + CC BY-SA 3.0/4.0 + Apache-2.0 (agregat; vezi SOURCE) | MIT + GPL-2.0-or-later + CC BY-SA 3.0/4.0 + Apache-2.0 (agregat; vezi SOURCE) (text: licenses/rue.txt) | listă de cuvinte, acoperire parțială (91,5 % pe text din același domeniu; 67,3 % pe text tehnic); detalii: licenses/rue-SOURCE.md |
| sq.aff, sq.dic | Shqip | bgodole/korrektor@d938b148eb („Korrektor i gjuhës shqipe”) | 1.26.11 | 2026-11-06 | GPL-3.0 | GPL-3.0 (text: licenses/sq.txt) | complet; detalii: licenses/sq-SOURCE.md |
| yi.aff, yi.dic | ייִדיש | alephreish/hunspell-yi@9f537e5a46 + bloc ICONV propriu (acceptă și ortografia YIVO punctată) | 9f537e5 | 2017-05-11 | GPL-3.0 | GPL-3.0 (text: licenses/yi.txt) | complet; detalii: licenses/yi-SOURCE.md |

Textele licențelor: [GPL-2.0](https://www.gnu.org/licenses/old-licenses/gpl-2.0.txt) · [LGPL-2.1](https://www.gnu.org/licenses/old-licenses/lgpl-2.1.txt) · [MPL-1.1](https://www.mozilla.org/MPL/1.1/) · [MIT](https://opensource.org/license/mit) · [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.txt) · [LGPL-3.0](https://www.gnu.org/licenses/lgpl-3.0.txt) · [MPL-2.0](https://www.mozilla.org/MPL/2.0/).
Textele integrale ale licențelor sub care sunt redistribuite fișierele (copii locale, SPDX v3.25.0): [GPL-2.0](licenses/texts/GPL-2.0.txt) · [GPL-3.0](licenses/texts/GPL-3.0.txt) · [LGPL-2.1](licenses/texts/LGPL-2.1.txt) · [LGPL-3.0](licenses/texts/LGPL-3.0.txt) · [MIT](licenses/texts/MIT.txt) · [MPL-1.1](licenses/texts/MPL-1.1.txt) · [MPL-2.0](licenses/texts/MPL-2.0.txt).
Metadatele în format citibil de program: `dict/meta.json` (generat de scripts/fetch-dicts.mjs, cu SHA-256 al fișierelor-sursă).

Notă (uk): În amonte există dict_uk v6.8.6 (2026-11), dar fără fișiere Hunspell gata construite în depozit.
