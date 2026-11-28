# rue — rusină (chirilică) — proveniență și construcție

Dicționar Hunspell gata făcut nu am putut obține: extensia OpenOffice „Rusyn (Slovakia) spell check” 2012.06.10
(autor Gazeb, proiect zvizda.euweb.cz) nu are **nicio licență declarată** pe pagina extensiei, iar descărcarea
(extensions.openoffice.org → SourceForge, zvizda.euweb.cz) e blocată din acest mediu; pe GitHub nu există `rue*.dic/.aff`,
`giellalt/lang-rue` e un schelet gol (11 linii de lexicon), `apertium-rue` nu există.
Dicționarul este **construit** pe 2026-11-28 cu `tools/dict-extra/corpus_build.py rue.cfg.json`.
Rezultat: **230 129 de forme**, listă simplă (`rue.aff` = SET/TRY/REP), 4,1 MB.

## Surse (starea din 28.11.2026)
| Sursă | Versiune / commit | Licență | Aport |
|---|---|---|---|
| `lemkotools.rue.lemko` (model lexical Keyman, lemko.tools), `source/wordlist.tsv` | 0.3.0 din **2026-10-16**; keymanapp/lexical-models `1935a2e53877…` (2026-11-26) | MIT | 219 273 de forme (34 625 de lexeme flexionate) — integral |
| MediaWiki `rue.json`: nucleu `f0fe6cd265a8…` (2026-11-27) + 189 de fișiere `wikimedia/*` (`MEDIAWIKI-MANIFEST.tsv`) | 2026-11-27/28 | GPL-2.0-or-later | 50 868 de cuvinte; prag ≥ 1 (mesaje revizuite) |
| Wikipedia rue: InputNeuron/langcat `train2/rue.txt` `d3fad5089680…` (2017-10-16); jlapeyra/language-recognition `d828a395a72b…` (2025-05-27); alcideslopes/DE2TLO-DLPDatasets `definition/RUE/WIKI.csv` `84fbe91b2870…` (2024-11-23) | | CC BY-SA 3.0/4.0 | 63 542 de cuvinte; prag ≥ 2 apariții |
| Wikționar: iwsfutcmd/wiktionary_extract `wordlists/rue` | `240f6e0598c1…` (2026-02-03) | CC BY-SA 4.0 | 1 392 (accentele U+0301 scoase) |
| huggingface/fineweb-2 `wordlists-0.85/rue_Cyrl.txt` | `d0defb24f193…` (2025-10-27) | Apache-2.0 | 751 |

Reguli: listele intră integral; din texte intră formele cu ≥ 2 apariții în total (≥ 1 pentru mesajele MediaWiki) sau aflate
deja într-o listă; doar litere rusine (`абвгґдеєёжзиіїыйклмнопрстуфхцчшщьъюяэ`), fără sigle; majuscula de început de propoziție
e coborâtă când există și forma cu minusculă. Din texte au rezultat 9 398 de forme noi față de liste.

## Măsurare (`tools/dict-extra/measure.mjs`)
- `tests/rue.txt` (text propriu, 189 de cuvinte, norma de Prešov): **173 acceptate = 91,5 %**; `tests/rue-typos.txt`: 20/20 respinse.
  (Doar cu lista lemkiană + MediaWiki: 78,3 %.)
- README.rue.md (819 cuvinte chirilice, vocabular tehnic, traducere automată): 67,3 %.

## Limitări
- **Două norme amestecate**: 95 % din intrări sunt lemkiene (Polonia; fără `ї`/`ё`, cu forme ca «был», «што»), iar textele
  Wikipedia/MediaWiki urmează mai ales norma de Prešov (Slovacia) și variante subcarpatice. Un text de Prešov are acoperire
  mai slabă la flexiuni (ex. respinse: «приходять», «знають», «нашім», «програмы»); dicționarul nu semnalează amestecul de norme.
- Eșantioanele Wikipedia sunt mici (≈ 63 000 de cuvinte, o parte din 2017): dump-urile și Leipzig Corpora sunt inaccesibile de aici.
- Respinse: propozițiile Tatoeba etichetate `rue` (Tatoeba-Challenge) — sunt în rusina panonică (rsk: «ше», «нєй», «улїци»), altă limbă;
  yvesscherrer/rusyn (fără licență); svvvst/anki-rusyn (GPL-3.0, doar pachet Anki); wikipron `rue_cyrl_narrow.tsv` (106 nume proprii, neutilizat).
