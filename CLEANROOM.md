# ERATA — Clean-room methodology

**English** · [Română](docs/l10n/ro/CLEANROOM.md) · [Français](docs/l10n/fr/CLEANROOM.md) · [Italiano](docs/l10n/it/CLEANROOM.md) · [Español](docs/l10n/es/CLEANROOM.md) · [Português](docs/l10n/pt/CLEANROOM.md) · [Deutsch](docs/l10n/de/CLEANROOM.md) · [Magyar](docs/l10n/hu/CLEANROOM.md) · [Українська](docs/l10n/uk/CLEANROOM.md) · [Türkçe](docs/l10n/tr/CLEANROOM.md) · [Qırımtatarca](docs/l10n/crh/CLEANROOM.md) · [Русский](docs/l10n/ru/CLEANROOM.md) · [Српски](docs/l10n/sr/CLEANROOM.md) · [Slovenčina](docs/l10n/sk/CLEANROOM.md) · [Български](docs/l10n/bg/CLEANROOM.md) · [Hrvatski](docs/l10n/hr/CLEANROOM.md) · [Ελληνικά](docs/l10n/el/CLEANROOM.md) · [ייִדיש](docs/l10n/yi/CLEANROOM.md) · [Čeština](docs/l10n/cs/CLEANROOM.md) · [Polski](docs/l10n/pl/CLEANROOM.md) · [Հայերեն](docs/l10n/hy/CLEANROOM.md) · [Русиньскый](docs/l10n/rue/CLEANROOM.md) · [Shqip](docs/l10n/sq/CLEANROOM.md) · [Македонски](docs/l10n/mk/CLEANROOM.md) · [Romani](docs/l10n/rmy/CLEANROOM.md) · [Esperanto](docs/l10n/eo/CLEANROOM.md) · [Latina](docs/l10n/la/CLEANROOM.md)

Version: 0.5.1 · Last updated: 28 November 2026

ERATA is written from scratch. It **does not contain and is not derived from** the code, the rules (XML/Java), the data or the message texts of LanguageTool or of any other proofreader.

## What was done
- **The Hunspell engine** (`src/core/hunspell.js`) is our own implementation of the `.aff`/`.dic` format, written from the public description of the format (prefixes, suffixes, continuation flags, compounding, REP, MAP, KEY, TRY, ICONV and others).
- **The rules** (`src/core/rules/*.js`) were written originally, from general knowledge of each language's grammar, spelling and typography (normative grammars and orthographies), each as a JavaScript function or a table of our own.
- **Language detection** (`src/core/langid.js`) uses script detection and hand-written lists of function words and distinctive letters.
- **Suggestions** (weighted Damerau–Levenshtein distance, diacritic variants, REP, word splitting) are our own algorithms.
- **Evaluation data** under `test/eval/` (correct corpora, labelled error sets, detection fragments) was written by the project itself.

## What was NOT done
- No file from the LanguageTool repository was opened, copied or translated.
- No rule identifiers, message wordings or example sets of other projects were reproduced.
- No n-grams or models from LanguageTool or other proofreaders were used.
- The comparison in `docs/COMPARISON.md` relies only on public product pages, documentation and store listings.

## Dictionaries are third-party data
The dictionaries in `dict/` are **not** part of the clean-room code and are **not** under the Apache-2.0 licence of ERATA. They are independent Hunspell projects, shipped as separate data files under their own licences (GPL, LGPL, MPL, BSD, MIT and others), and ERATA reads them with its own parser. `dict/LICENSES.md` lists, for every file, the source, the version, the upstream date and the licence.

Three dictionaries did not exist as ready-made Hunspell projects and were **built by this project from free sources**, with attribution: Crimean Tatar (forms generated with the free Apertium analyser plus free texts), Rusyn and Romani (word lists from free lexical resources and free texts). Every entry comes from a cited source; no words were invented. They are word lists with partial coverage, and the build scripts are in `tools/dict-extra/`.

## Translations
The interface, the README, the presentation page and these documents exist in 27 languages. Apart from the eight core languages, the translations are original machine translations of the project's own English texts and have not yet been reviewed by native speakers.

## Rules for contributions
1. Write the rule from your own knowledge of the language, not by following another proofreader.
2. Add tests: sentences the rule must flag and correct sentences it must not flag, in `test/`.
3. If you consulted a grammar or a normative dictionary, cite it in the commit message.
4. A new dictionary needs a clear free licence and a documented source.
