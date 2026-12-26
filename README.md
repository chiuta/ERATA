# ERATA — offline proofreader for the browser

**English** · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Version: 0.5.2 · Last updated: 26 December 2026

ERATA is a browser extension that checks spelling, grammar, punctuation and typography **entirely on your device**. There is no account, no server and no telemetry: your text never leaves your computer. It is written clean-room (see [CLEANROOM.md](CLEANROOM.md)) and released under the Apache-2.0 licence.

## Features
- Works in `textarea`, `input` and `contenteditable` fields, including rich editors. Underlines are drawn in a separate layer and **never modify the page DOM**.
- **Per-paragraph language detection**, so foreign passages do not trigger false alarms.
- **Deep Romanian support:** comma-below ș/ț instead of cedilla, “să/sa”, “într-un”, “între 5 și 10”, commas before “dar/însă”, lowercase months, pleonasms, clitics and more.
- **Diacritics restoration** (ro, fr, es, pt), applied only where the fix is unambiguous.
- Accessible markers: error types differ by line shape (wavy, solid, dashed, dotted), not only by colour.
- Personal dictionary, custom regex rules, per-site switch, import/export of settings, import of any Hunspell dictionary.
- Text Studio page, “Fix all”, readability score, two style checks (very long sentences, close repetitions).
- Optional rewrite through a **local** model (OpenAI-compatible endpoint on `localhost` only), off by default.
- Interface in 27 languages: the 8 core ones (ro, en, fr, it, es, pt, de, hu), the national-minority languages of Romania and, new in 0.5.0, Esperanto and Latin. The interface language is independent of the language being checked.

Shortcuts: `Alt+Shift+F` fixes everything in the active field, `Alt+Shift+E` toggles ERATA on the current site. Keyboard: Alt+Shift+Space suggestions · Alt+Shift+M menu · Esc close.

## All options and functions
Everything you can set or use, in one place.

- **Check categories.** Spelling, grammar, punctuation, typography and style can each be turned on or off.
- **Languages.** Automatic per-paragraph detection, or force a language for a field (field menu, Text Studio); default language; English variant: US + GB, US only or GB only.
- **Interface.** 27 interface languages, independent of the language being checked; right-to-left layout for Yiddish.
- **Style hints.** Threshold for “long sentence” (15–120 words, default 40) and hints for close repetitions.
- **Personal dictionary and ignoring.** Add a word, ignore one hit, turn off a rule (turn it back on in the settings), turn ERATA off for a site; a master on/off switch.
- **Custom rules.** Your own regex rules with pattern, replacement, message and language; unsafe or overly complex patterns are rejected.
- **Dictionaries.** Status of the dictionary of each of the 27 languages; import a Hunspell dictionary (.aff + .dic, or ZIP/.oxt/.xpi) and remove it later; optional spelling with partial word lists.
- **Fix all and diacritics.** “Fix all”, diacritics restoration (ro, fr, es, pt) and the Text Studio page with a copy button.
- **Local rewrite.** Off by default: model name and an endpoint on localhost only; the browser asks for permission.
- **In the field.** In-field badge on or off; hide the browser’s native spellchecker; fields marked `data-erata="off"` are skipped.
- **Backup.** Export and import all settings as a JSON file.
- **Shortcuts.** Alt+Shift+F fix all · Alt+Shift+E on/off for this site · Alt+Shift+Space suggestions · Alt+Shift+M menu · Esc close.
- **Accessibility.** Markers differ by line shape; the interface follows the system’s dark theme, high contrast, forced colours and reduced motion; operable by keyboard; fixes are announced to screen readers.

## Supported languages — what is really there
Since 0.5.0 every one of the 27 languages ships a dictionary, but quality, age and licence differ a lot. The table is generated from `dict/meta.json` (the source of truth, with `dict/LICENSES.md`); “Rules” counts the language-specific rule objects.

| Language | Spelling | Dictionary version | Upstream date | Licence used | Quality | Rules |
|---|---|---|---|---|---|---|
| English (en) | bundled | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | full | 5 |
| Română (ro) | bundled | 3.3.10 | 2026-07-27 | MPL-1.1 | full | 18 |
| Français (fr) | bundled | 7.7 | 2026-07-04 | MPL-2.0 | full | 5 |
| Italiano (it) | bundled | 5.1.1 | 2022-11-11 | GPL-3.0 | full | 11 |
| Español (es) | bundled | 2.9 | 2025-02-13 | MPL-1.1 | full | 3 |
| Português (pt) | bundled | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | full | 2 |
| Deutsch (de) | bundled | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | full | 13 |
| Magyar (hu) | bundled | 1.9 | 2025-12-16 | MPL-2.0 | full | 12 |
| Українська (uk) | bundled | 6.7.5 | 2026-02-25 | MPL-1.1 | full | 15 |
| Türkçe (tr) | bundled | 1.1.1 | 2023-12-30 | MPL-2.0 | full | 13 |
| Qırımtatarca (crh) | bundled, off by default | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | word list | 6 |
| Русский (ru) | bundled | 1.0.9 | 2026-08-19 | MPL-2.0 | full | 15 |
| Српски (sr) | bundled | 2019-04 | 2019-04-20 | MPL-2.0 | full | 13 |
| Slovenčina (sk) | bundled | 2.4.8 | 2024-09-13 | MPL-1.1 | full | 11 |
| Български (bg) | bundled | 4.x | 2018-06-29 | GPL-2.0 | full | 14 |
| Hrvatski (hr) | bundled | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | full | 12 |
| Ελληνικά (el) | bundled | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | full | 12 |
| ייִדיש (yi) | bundled | 9f537e5 | 2017-05-11 | GPL-3.0 | full | 6 |
| Čeština (cs) | bundled | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | full | 13 |
| Polski (pl) | bundled | 20260511 | 2026-06-10 | MPL-1.1 | full | 11 |
| Հայերեն (hy) | bundled | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | full | 13 |
| Русиньскый (rue) | bundled, off by default | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | word list | 6 |
| Shqip (sq) | bundled | 1.26.11 | 2026-11-06 | GPL-3.0 | full | 9 |
| Македонски (mk) | bundled | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | full | 10 |
| Romani (rmy) | bundled, off by default | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | word list | 5 |
| Esperanto (eo) | bundled | 2021-04 | 2021-04-11 | GPL-2.0 | full | 11 |
| Latina (la) | bundled | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | full | 5 |

- **Quality.** *Full* is a real Hunspell dictionary. *Word list* (crh, rmy, rue) is a partial list built by this project from free sources: about 92–94% coverage of same-domain text, only 44–67% of technical text. Spelling with these three is **off by default**; if you enable it in the options it shows only discreet hints, with more false alarms.
- **Licences.** Dictionaries are third-party data under their own licences, not Apache-2.0. Several are GPL-only (de, it, cs, bg, mk, eo, la, sq, yi, crh) and are shipped under the GPL, unmodified apart from UTF-8 transcoding; where several licences are offered, the column shows the one ERATA redistributes. Details: [dict/LICENSES.md](dict/LICENSES.md). For hr, the upstream file says only “LGPL/SISSL”, so the LGPL version (2.1) is not specified there.
- **Rules.** Every language also gets 12 shared rules and 2 style checks. Counts are of rule objects (many bundle several patterns) and say nothing about correctness; Romanian is the deepest, while en, es, pt, fr, la and rmy have only a handful.
- Any other Hunspell dictionary can be imported as `.aff` + `.dic` or as a ZIP/`.oxt`/`.xpi` holding one pair; the language detector knows only the 27 languages above. At most four dictionaries stay in memory (LRU); the zipped package is about 37 MB.

## Translations
The interface, this README and the presentation page exist in 27 languages. Eight of them (ro, en, fr, it, es, pt, de, hu) are the project's core languages; seventeen were added in 0.4.0 and two (Esperanto and Latin) in 0.5.0. **Machine translation, not yet reviewed by a native speaker. Corrections are welcome: https://github.com/chiuta/ERATA/issues** Lowest confidence: Rusyn, Romani, Crimean Tatar, Yiddish and Latin; moderate: Armenian and Albanian. The documents under `docs/l10n/` are machine translations too, and the English text prevails. Translating the interface does not add spell checking: see the table above for what is actually checked.

## Privacy
All checking happens inside the extension. There is no ERATA server, account, telemetry or analytics, and the extension requests no network permission. The single exception is the optional, off-by-default local rewrite, which can send one sentence to an endpoint on `localhost`/`127.0.0.1` that you choose. Settings, the personal dictionary and imported dictionaries stay in `storage.local` and IndexedDB on your device. Password, e-mail and card fields, and fields marked `data-erata="off"`, are ignored. Separately, the popup’s “Check for a new version” button asks `api.github.com` for the list of releases, only when you press it: GitHub then sees your IP address, and none of your text is sent. Details: [PRIVACY.md](PRIVACY.md).

## Installation
ERATA is built from source for now.
```bash
npm i && npm run dicts && npm run build
```
- **Requirements:** Chromium-based browsers (Chrome, Edge, Opera) 120 or newer; Firefox 142 or newer; Safari 17 or newer (untested).
- **Chrome / Edge / Opera:** open `chrome://extensions`, enable Developer mode, choose “Load unpacked” and select `dist/chrome`.
- **Firefox:** open `about:debugging`, choose “Load Temporary Add-on” and select `dist/firefox/manifest.json`.
- **Safari (via Xcode, macOS only):** `xcrun safari-web-extension-converter dist/safari`, then build and run the generated Xcode project. The Safari build has **not been tested** by the author; see [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA contains and derives nothing from the code, rules (XML/Java), data or message texts of LanguageTool or any other checker. The Hunspell parser, the rules, the language detector and the suggestion algorithms were written from scratch from public format descriptions and general knowledge of grammar and typography. Bundled dictionaries are independent Hunspell projects with their own licences ([dict/LICENSES.md](dict/LICENSES.md)). Full method: [CLEANROOM.md](CLEANROOM.md).

## Comparison with the alternatives (short and honest)
Full write-up with sources and caveats: [docs/COMPARISON.md](docs/COMPARISON.md). Facts about competitors were gathered from public pages on 2026-11-18; anything marked *unverified* there is not confirmed.

- **LanguageTool, Grammarly, Microsoft Editor:** far more grammar coverage in the major languages (LanguageTool publishes rule counts in the thousands for English, French, German, Spanish and Portuguese), plus clarity and rewriting features, Google Docs and mobile. They send text to vendor clouds by default. ERATA does not.
- **Harper:** also fully local and very active, but English only.
- **Native browser spellcheck:** local in its basic mode, spelling only, no grammar.
- **Vale and LTeX+:** developer tools for editors and the command line, not browser extensions.
- **Where ERATA is useful:** a local browser extension combining spelling and targeted rules for Romanian, French, Spanish, Portuguese and English, with diacritics restoration, custom rules and imported dictionaries. For Romanian, the sources found suggest the incumbents are comparatively thin (spelling only in Microsoft Editor; the LanguageTool project page shows no recent rule changes for Romanian); this reflects public statements, not a benchmark.
- **Where it loses:** ERATA has about 270 language-specific rule objects spread over 27 languages, plus 12 shared rules and 2 style checks (a rough count of objects, not audited), against thousands of rules per major language in LanguageTool; most languages added since 0.4.0 have between 5 and 15 rules and rely mainly on dictionary spelling. No precision/recall measurement against an independent corpus exists: the evaluation sets were written by the author.

## Known limits
- Far fewer grammar rules than long-established checkers; no statistical layer for real-word errors.
- Only the first 80,000 characters of a field's text are checked; the rest is left unchecked.
- No Google Docs (canvas editor), no mobile, no desktop or word-processor integration.
- Automated browser tests run on Chromium only. Firefox passes `web-ext lint` but has not been run in a browser here. Safari is untested.
- Crimean Tatar, Rusyn and Romani have only partial word lists: spelling is off by default and produces more false alarms when enabled. The other dictionaries differ in age and quality (several date from 2017–2019).
- Bundled GPL dictionaries are shipped under their own licences, not Apache-2.0. The package is about 37 MB zipped (about 150 MB unpacked) because it carries 30 dictionaries.
- The interface and document translations are unreviewed machine translations, and the evaluation sets were written by the author, so they are not an independent benchmark.
- No independent accessibility audit.
- The project is new (first releases dated 18 November 2026): no user base or track record yet.

## Development
Requires Node.js >= 24.
```bash
npm i            # install dependencies
npm run dicts    # copy the Hunspell dictionaries into dict/
npm test         # unit tests
npm run build    # produces dist/chrome, dist/firefox, dist/safari
```
`npm run pack` additionally creates `.zip` archives.

## Bundled dictionaries and the GPL

ERATA's own code is Apache-2.0. The spelling dictionaries in `dict/` (and `dict-extra/`) are **third-party data under their own licences, not Apache-2.0**. Several are GPL-only: de, it, cs, bg, mk, eo, la, sq, yi and crh (GPL-2.0 or GPL-3.0, see the table above); rmy and rue are aggregates that include GPL-2.0-or-later parts.

- The dictionaries are separate data files that the code reads at run time (a parser of its own, nothing linked in); the package is a simple *aggregation* of Apache-2.0 code and GPL data. Which licence applies to which file, with the upstream source and version, is in [`dict/LICENSES.md`](dict/LICENSES.md), [`dict/meta.json`](dict/meta.json) and [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md); the licence texts and notices are in `dict/licenses/` and `dict-extra/`.
- **If you redistribute the whole package** (the extension, a fork, a mirror), you must comply with the GPL for those dictionary files: keep the licence text and copyright notices, state that they are under the GPL, and offer the complete source. For these files the source is the shipped `.aff`/`.dic` pair itself (unmodified apart from UTF-8 transcoding where noted); do not strip the headers or the `licenses/` folders.
- If you do not want GPL files in your distribution, remove those dictionaries (and their entries in `dict/meta.json`) from your copy; the code works without them, with fewer languages.
- Whether this aggregation is enough under the GPL in your jurisdiction is a legal question that this project has **not** had reviewed; if it matters to you, ask a lawyer.

## Licence
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). See [LICENSE](LICENSE). Bundled dictionaries keep their own licences ([dict/LICENSES.md](dict/LICENSES.md)).

## Support
If ERATA is useful to you, you can support its development: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Quality and security

Local `node --test` (Node 22): several timing-based performance assertions failed in the constrained build environment (e.g. "ro letters: 17706 ms"); results are inconclusive and not claimed as passing. Vulnerability reporting: [SECURITY.md](SECURITY.md). Dependency updates: Dependabot (already configured).
