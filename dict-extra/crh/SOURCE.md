# crh — tătară crimeeană (alfabet latin) — proveniență și construcție

Nu există un dicționar Hunspell/aspell gata făcut pentru crh (căutat: GitHub după `crh*.dic/.aff`, LibreOffice/dictionaries,
wooorm/dictionaries, titoBouzout/Dictionaries, extensii LibreOffice/Firefox; `giellalt/lang-crh` nu există). Dicționarul este
**construit** pe 2026-11-28 cu `tools/dict-extra/crh_compile_fst.py` + `crh_build.py` (config: `crh.cfg.json`;
sursele se aduc cu `fetch_sources.sh`). Rezultat: **349 058 de forme**, listă simplă (`crh.aff` = SET/TRY/REP, fără afixe), 4,5 MB.

## Surse (starea din 28.11.2026)
| Sursă | Commit (data HEAD) | Licență | Rol |
|---|---|---|---|
| apertium/apertium-crh (`.lexc` + `.twol`) | `10156a7f6002…` (2023-05-31 = ultima actualizare în amonte) | GPL-3.0 | analizor: validare + generare de forme |
| mozilla-l10n/firefox-l10n `crh/` | `b7a80cabb1d7…` (2026-11-28) | MPL-2.0 | text (26 700 de cuvinte) |
| MediaWiki `crh-latn.json`: nucleu `f0fe6cd265a8…` (2026-11-27) + 160 de fișiere din depozitele `wikimedia/*` (commit pe fișier în `MEDIAWIKI-MANIFEST.tsv`) | 2026-11-27/28 | GPL-2.0-or-later | text (25 339) |
| Helsinki-NLP/Tatoeba-Challenge `data/test/*crh*` | `bd05f087e91e…` (2026-11-14) | CC BY 2.0 FR | text (911) |
| Wikipedia crh: InputNeuron/langcat `train2/crh.txt` `d3fad5089680…` (2017-10-16); jlapeyra/language-recognition `d828a395a72b…` (2025-05-27); alcideslopes/DE2TLO-DLPDatasets `84fbe91b2870…` (2024-11-23) | | CC BY-SA 3.0/4.0 | text (83 189) |
| Wikționar: iwsfutcmd/wiktionary_extract `wordlists/crh` | `240f6e0598c1…` (2026-02-03) | CC BY-SA 4.0 | listă |
| huggingface/fineweb-2 `wordlists-0.85/crh_Latn.txt` | `d0defb24f193…` (2025-10-27) | Apache-2.0 | listă |
| *numai filtru:* apertium-crh `texts/*.txt`; prosvita/QIRIMTATARTILI `text/**/*.crh.md` `28a9c34b0a97…` (2023-04-17) | | (texte literare/presă) | 259 168 de cuvinte, doar frecvențe |

## Cum s-a construit
1. Analizorul: `apertium-crh.crh.lexc` fără liniile `Dir/LR` și `Err/Orth` (varianta normativă, ca ținta `RL` din Makefile.am)
   compus-intersectat cu `apertium-crh.crh.twol`, cu pachetul PyPI `hfst` 3.12.2.
2. Cuvintele din textele și listele libere (B–F în script): acceptate de analizor → incluse (17 272 de tipuri);
   neacceptate → incluse doar dacă apar de ≥ 3 ori, sunt scrise numai cu alfabetul crh și nu sunt cuvinte englezești (3 798).
3. Textele „numai filtru”: o formă intră doar dacă analizorul o generează (28 329 de tipuri) — cuvântul provine deci din apertium-crh.
4. Generare: pentru fiecare lemă din lexiconul apertium (6 198 substantive, 1 477 adjective, 1 067 verbe, 3 454 nume proprii,
   93 adverbe) se aplică cele mai frecvente șabloane de flexiune ale clasei, învățate din analiza textelor
   (substantive 60, adjective 25, verbe 100, nume proprii 12, adverbe 4) → 312 867 de forme noi.
   Nicio formă nu e inventată: fiecare e fie atestată în surse, fie produsă de analizorul apertium-crh.
Declarația Universală (wooorm/udhr `declaration/crh.html`) NU a intrat în construcție: e textul de test.

## Măsurare (`tools/dict-extra/measure.mjs`)
- `tests/crh.txt` (DUDO, 1 391 de cuvinte, ținut deoparte): **1 281 acceptate = 92,1 %**; `tests/crh-typos.txt`: 20/20 respinse.
- README.crh.md (989 de cuvinte latine, inclusiv termeni englezești/tehnici, traducere automată): 67,0 %.
- Variantă mai mică (șabloane 30/12/50/8): 186 479 de intrări, ~89 % pe același text.

## Limitări
- Listă finită dintr-o limbă aglutinantă: formele rare (lanțuri lungi de sufixe, derivări `-lıq`, `-ma`, pasive/cauzative
  neaflate în lexicon) sunt respinse. Șabloanele sunt aplicate tuturor lemelor clasei, deci există forme corecte gramatical dar nefolosite.
- Doar alfabetul latin. Sursele chirilice (unilex `data/frequency/crh.txt`, 23 000 de forme; `MessagesCrh_cyrl`, `crh-cyrl.json`)
  NU au fost transliterate: trecerea chirilic→latin nu e deterministă (о→o/ö, у→u/ü) fără dicționar de excepții.
- Eșantionul Wikipedia din langcat e din 2017 (nu am acces la dump-uri actuale: wikipedia.org/dumps.wikimedia.org blocate).
- Respinse/neutilizate: prosvita/QIRIMTATARTILI ca sursă directă (depozit CC0, dar textele sunt opere literare cu drepturi
  neclare → folosit doar ca filtru de frecvență); qirimca/pos_dict (fără licență); `dev/crh_CYRL2LAT.tsv` din apertium
  (dicționar crh–ru de origine neprecizată); Common Voice, UD, GNOME, LibreOffice/translations (nu au crh).
