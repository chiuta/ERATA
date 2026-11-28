# rmy — romani vlax (alfabet latin) — proveniență și construcție

Nu există dicționar Hunspell/aspell pentru romani: `giellalt/lang-rmy` e un schelet (46 de linii de lexicon), `apertium-rmy`
are ~80 de leme și niciun fișier de licență, `lang-rom`/`apertium-rom` nu există. Dicționarul este **construit** pe 2026-11-28 cu
`tools/dict-extra/corpus_build.py rmy.cfg.json`. Rezultat: **7 738 de forme**, listă simplă (`rmy.aff` = SET/TRY/REP), 75 KB.

## Surse (starea din 28.11.2026)
| Sursă | Commit (data) | Licență | Aport |
|---|---|---|---|
| unicode-org/unilex `data/frequency/rom.txt` (frecvențe din Biblia kalderash RMYCVV, colectate cu google/corpuscrawler) | `b3a9ae27a0c2…` (2024-08-31) | Unicode-DFS-2016 (antet) / Unicode License V3 | 3 717 forme |
| huggingface/fineweb-2 `wordlists-0.85/rmy_Latn.txt` | `d0defb24f193…` (2025-10-27) | Apache-2.0 | 1 059 |
| Wikționar: iwsfutcmd/wiktionary_extract `wordlists/rmy`, `wordlists/rom` `240f6e0598c1…` (2026-02-03); CUNY-CL/wikipron `rom_latn_broad.tsv` `d282e848a211…` (2026-07-23) | | CC BY-SA 4.0 | 1 480 + 116 |
| MediaWiki `rmy.json`: nucleu `f0fe6cd265a8…` (2026-11-27) + 15 fișiere `wikimedia/*` (`MEDIAWIKI-MANIFEST.tsv`) | 2026-11-27/28 | GPL-2.0-or-later | 2 465 de cuvinte; prag ≥ 1 |
| Wikipedia rmy: InputNeuron/langcat `train2/rmy.txt` `d3fad5089680…` (2017-10-16); jlapeyra/language-recognition `d828a395a72b…` (2025-05-27); alcideslopes/DE2TLO-DLPDatasets `definition/RMY/WIKI.csv` `84fbe91b2870…` (2024-11-23) | | CC BY-SA 3.0/4.0 | 24 569 de cuvinte; prag ≥ 2 |
| Tatoeba `rom` din Helsinki-NLP/Tatoeba-Challenge `data/test/*rom*` (4/5 din propoziții) | `bd05f087e91e…` (2026-11-14) | CC BY 2.0 FR | 3 648 de cuvinte; prag ≥ 1 |

Reguli: listele intră integral; din texte intră formele cu ≥ 2 apariții (≥ 1 pentru MediaWiki și Tatoeba, propoziții revizuite) sau
aflate deja într-o listă; cuvintele englezești (dict/en.dic) văzute doar în Wikipedia/MediaWiki sunt respinse; fără sigle.
Fiecare a 5-a propoziție Tatoeba (149 de propoziții, 980 de cuvinte) e ținută deoparte în `tests/rmy-tatoeba-heldout.txt`.

## Măsurare (`tools/dict-extra/measure.mjs`)
- propozițiile Tatoeba ținute deoparte (980 de cuvinte): **917 acceptate = 93,6 %**; `tests/rmy-typos.txt`: 20/20 respinse.
  Cifra e **optimistă**: aceleași persoane au scris și propozițiile din construcție (propoziții scurte, «Tom»/«Mary» frecvente).
- README.rmy.md (1 157 de cuvinte latine, text tehnic tradus automat, multe internaționalisme): **43,6 %** — mult sub ținta de 85 %.
  Pentru proză obișnuită în afara domeniilor surselor, acoperirea reală e probabil între aceste două valori.

## Limitări
- Volum foarte mic de text liber în romani: 7 738 de forme nu pot acoperi flexiunea limbii.
- **Ortografii amestecate** (romani nu are o normă unică): š/č/ž (Tatoeba, Wikționar), sh/ch/zh și grafii sud-americane
  kk/ll/pp (Biblia kalderash), ś/ć/ź/θ/ř (ortografia Courthiade de pe Wikipedia), ă/ș/ț. Dicționarul le acceptă pe toate și nu
  semnalează amestecul. Lista unilex/Tatoeba e etichetată `rom` (macrolimbă): conține și forme din alte dialecte decât vlax.
- Variantă opțională `rmy.with-giella.cfg.json`: adaugă giellalt/corpus-rmy `31ee2ce2e8cd…` (2026-09-27; 103 372 de cuvinte kalderash/lovara,
  traduceri ale unor pagini ale autorităților suedeze) → 11 421 de forme, 94,6 % / 48,7 %. **Neinclusă implicit**: documentele au
  doar marcajul `<availability><free/>` în metadatele Giella, fără o licență explicită.
- Respinse: apertium-rmy (fără licență, ~80 de leme); UDHR „rmy” din wooorm/udhr (este de fapt aromână); UDHR rmn (romani balcanică, alt dialect);
  palkokec/romani-chib (romani carpatică/slovacă); IoanRazvan/mt-project2 (fără licență); Wikipedia rmy actuală (inaccesibilă de aici).
