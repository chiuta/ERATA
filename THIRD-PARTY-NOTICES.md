# Third-party notices

ERATA's own code (src/, extension/, tools, tests) is licensed under Apache-2.0 (see LICENSE and NOTICE).

The Hunspell dictionaries shipped in `dict/` (and the dictionaries built by this project in `dict-extra/`) are third-party data. They were NOT relicensed: each file stays under the licence(s) of its authors. The authoritative, per-file table (source, pinned revision, version, upstream date, licence offered, licence used by ERATA) is `dict/LICENSES.md`; machine-readable data with SHA-256 is `dict/meta.json`; full licence texts are in `dict/licenses/texts/` and the upstream notices in `dict/licenses/notices/`.

Summary of the licence used by ERATA for redistribution (details and upstream authors in `dict/LICENSES.md`):

| Licence | Dictionaries (language codes) |
|---|---|
| GPL-3.0 (GPL-only or chosen) | de, it, mk, sq, yi, crh (derived from apertium-crh) |
| GPL-2.0 (GPL-only or chosen) | cs, bg, eo, la |
| LGPL-2.1 / LGPL-3.0 | hr, en-GB |
| MPL-1.1 / MPL-2.0 | ro, es, pt, pt-PT, hu, tr, ru, sr, sr-latn, sk, el, pl, hy, uk, fr |
| MIT AND BSD (SCOWL) | en |
| Aggregates (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0-or-later, CC BY 2.0 FR, MIT) | rmy, rue |

Authors and sources include LibreOffice/dictionaries, wooorm/dictionaries, Grammalecte, SCOWL, igerman98/frami, LibreItalia, bgoffice, Czech-Hunspell, Esperantilo, apertium-crh, unicode-org/unilex, lemkotools, korrektor (sq), hunspell-yi, and others named in `dict/LICENSES.md`.

Distribution note: the GPL dictionaries are distributed together with the Apache-2.0 code as separate data files read at run time ("mere aggregation"). Anyone who redistributes the whole package must comply with the GPL for those files (complete source = the shipped .aff/.dic pair, licence text, notices).
