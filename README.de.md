# ERATA — Offline-Korrekturhilfe für den Browser

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · **Deutsch** · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Version: 0.5.2 · Letzte Aktualisierung: 26. Dezember 2026

ERATA ist eine Browser-Erweiterung, die Rechtschreibung, Grammatik, Zeichensetzung und Typografie **vollständig auf Ihrem Gerät** prüft. Kein Konto, kein Server, keine Telemetrie: Ihr Text verlässt Ihren Rechner nie. ERATA wurde im Clean-Room-Verfahren entwickelt (siehe [CLEANROOM.md](CLEANROOM.md)) und steht unter der Apache-2.0-Lizenz.

## Funktionen
- Funktioniert in `textarea`-, `input`- und `contenteditable`-Feldern, auch in Rich-Text-Editoren. Die Unterstreichungen werden auf einer eigenen Ebene gezeichnet und **verändern nie das DOM der Seite**.
- **Spracherkennung pro Absatz**: Fremdsprachige Passagen lösen keinen Fehlalarm aus.
- **Rumänisch in der Tiefe**: ș/ț mit Komma statt Cedille, „să/sa“, „într-un“, „între 5 și 10“, Komma vor „dar/însă“, kleingeschriebene Monatsnamen, Pleonasmen, Klitika und mehr.
- **Wiederherstellung von Diakritika** (ro, fr, es, pt), nur wo die Korrektur eindeutig ist.
- Barrierefreie Markierungen: Fehlertypen unterscheiden sich auch durch die Linienform (gewellt, durchgezogen, gestrichelt, gepunktet), nicht nur durch die Farbe.
- Persönliches Wörterbuch, eigene Regeln (Regex), Schalter pro Website, Import und Export der Einstellungen, Import beliebiger Hunspell-Wörterbücher.
- Textstudio-Seite, „Alles korrigieren“, Lesbarkeitsindex, zwei Stilprüfungen (sehr lange Sätze, nahe Wiederholungen).
- Optionale Umformulierung über ein **lokales** Modell (OpenAI-kompatibler Endpunkt, nur auf `localhost`), standardmäßig deaktiviert.
- Oberfläche in 27 Sprachen: die 8 Kernsprachen (ro, en, fr, it, es, pt, de, hu), die Sprachen der nationalen Minderheiten Rumäniens und, neu in 0.5.0, Esperanto und Latein. Die Oberflächensprache ist unabhängig von der geprüften Sprache.

Tastenkürzel: `Alt+Shift+F` korrigiert alles im aktiven Feld, `Alt+Shift+E` schaltet ERATA für die aktuelle Website ein oder aus. Tastatur: Alt+Umschalt+Leertaste Vorschläge · Alt+Umschalt+M Menü · Esc schließen.

## Alle Optionen und Funktionen
Alles, was sich einstellen oder nutzen lässt, an einem Ort.

- **Prüfkategorien.** Rechtschreibung, Grammatik, Zeichensetzung, Typografie und Stil lassen sich einzeln ein- oder ausschalten.
- **Sprachen.** Automatische Erkennung pro Absatz oder erzwungene Sprache für ein Feld (Feldmenü, Textstudio); Standardsprache; Englischvariante: US + GB, nur US oder nur GB.
- **Oberfläche.** 27 Oberflächensprachen, unabhängig von der geprüften Sprache; Rechts-nach-links-Layout für Jiddisch.
- **Stilhinweise.** Schwelle für „langer Satz“ (15–120 Wörter, Standard 40) und Hinweise auf nahe Wiederholungen.
- **Eigenes Wörterbuch und Ignorieren.** Wort hinzufügen, einen Treffer ignorieren, eine Regel ausschalten (in den Einstellungen wieder einschaltbar), ERATA für eine Website ausschalten; ein globaler Ein/Aus-Schalter.
- **Eigene Regeln.** Eigene Regex-Regeln mit Muster, Ersetzung, Meldung und Sprache; unsichere oder zu komplexe Muster werden abgelehnt.
- **Wörterbücher.** Status des Wörterbuchs jeder der 27 Sprachen; Hunspell-Wörterbuch importieren (.aff + .dic oder ZIP/.oxt/.xpi) und später entfernen; optionale Rechtschreibprüfung mit Teil-Wortlisten.
- **Alles korrigieren und Diakritika.** „Alles korrigieren“, Wiederherstellung der Diakritika (ro, fr, es, pt) und die Seite Textstudio mit Kopierknopf.
- **Lokales Umschreiben.** Standardmäßig aus: Modellname und ein Endpunkt nur auf localhost; der Browser fragt nach der Erlaubnis.
- **Im Feld.** Plakette im Feld an oder aus; die eingebaute Rechtschreibprüfung des Browsers ausblenden; Felder mit `data-erata="off"` werden übersprungen.
- **Sicherung.** Alle Einstellungen als JSON-Datei exportieren und importieren.
- **Tastenkürzel.** Alt+Shift+F alles korrigieren · Alt+Shift+E an/aus für diese Website · Alt+Shift+Space Vorschläge · Alt+Shift+M Menü · Esc schließen.
- **Barrierefreiheit.** Markierungen unterscheiden sich durch die Linienform; die Oberfläche folgt dunklem Design, hohem Kontrast, erzwungenen Farben und reduzierter Bewegung des Systems; per Tastatur bedienbar; Korrekturen werden Screenreadern angesagt.

## Unterstützte Sprachen — was wirklich vorhanden ist
Seit 0.5.0 liefert jede der 27 Sprachen ein Wörterbuch mit, doch Qualität, Alter und Lizenz unterscheiden sich stark. Die Tabelle wird aus `dict/meta.json` erzeugt (maßgebliche Quelle, zusammen mit `dict/LICENSES.md`); „Regeln“ zählt die sprachspezifischen Regelobjekte.

| Sprache | Rechtschreibung | Wörterbuchversion | Datum upstream | Verwendete Lizenz | Qualität | Regeln |
|---|---|---|---|---|---|---|
| English (en) | enthalten | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | vollständig | 5 |
| Română (ro) | enthalten | 3.3.10 | 2026-07-27 | MPL-1.1 | vollständig | 18 |
| Français (fr) | enthalten | 7.7 | 2026-07-04 | MPL-2.0 | vollständig | 5 |
| Italiano (it) | enthalten | 5.1.1 | 2022-11-11 | GPL-3.0 | vollständig | 11 |
| Español (es) | enthalten | 2.9 | 2025-02-13 | MPL-1.1 | vollständig | 3 |
| Português (pt) | enthalten | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | vollständig | 2 |
| Deutsch (de) | enthalten | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | vollständig | 13 |
| Magyar (hu) | enthalten | 1.9 | 2025-12-16 | MPL-2.0 | vollständig | 12 |
| Українська (uk) | enthalten | 6.7.5 | 2026-02-25 | MPL-1.1 | vollständig | 15 |
| Türkçe (tr) | enthalten | 1.1.1 | 2023-12-30 | MPL-2.0 | vollständig | 13 |
| Qırımtatarca (crh) | enthalten, standardmäßig aus | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | Wortliste | 6 |
| Русский (ru) | enthalten | 1.0.9 | 2026-08-19 | MPL-2.0 | vollständig | 15 |
| Српски (sr) | enthalten | 2019-04 | 2019-04-20 | MPL-2.0 | vollständig | 13 |
| Slovenčina (sk) | enthalten | 2.4.8 | 2024-09-13 | MPL-1.1 | vollständig | 11 |
| Български (bg) | enthalten | 4.x | 2018-06-29 | GPL-2.0 | vollständig | 14 |
| Hrvatski (hr) | enthalten | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | vollständig | 12 |
| Ελληνικά (el) | enthalten | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | vollständig | 12 |
| ייִדיש (yi) | enthalten | 9f537e5 | 2017-05-11 | GPL-3.0 | vollständig | 6 |
| Čeština (cs) | enthalten | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | vollständig | 13 |
| Polski (pl) | enthalten | 20260511 | 2026-06-10 | MPL-1.1 | vollständig | 11 |
| Հայերեն (hy) | enthalten | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | vollständig | 13 |
| Русиньскый (rue) | enthalten, standardmäßig aus | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | Wortliste | 6 |
| Shqip (sq) | enthalten | 1.26.11 | 2026-11-06 | GPL-3.0 | vollständig | 9 |
| Македонски (mk) | enthalten | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | vollständig | 10 |
| Romani (rmy) | enthalten, standardmäßig aus | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | Wortliste | 5 |
| Esperanto (eo) | enthalten | 2021-04 | 2021-04-11 | GPL-2.0 | vollständig | 11 |
| Latina (la) | enthalten | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | vollständig | 5 |

- **Qualität.** *Vollständig* ist ein echtes Hunspell-Wörterbuch. *Wortliste* (crh, rmy, rue) ist eine Teilliste, die dieses Projekt aus freien Quellen erstellt hat: etwa 92–94 % Abdeckung bei Text aus derselben Domäne, nur 44–67 % bei Fachtext. Die Rechtschreibprüfung für diese drei ist **standardmäßig aus**; wenn Sie sie in den Optionen einschalten, erscheinen nur dezente Hinweise, mit mehr Fehlalarmen.
- **Lizenzen.** Die Wörterbücher sind Daten Dritter unter eigenen Lizenzen, nicht unter Apache-2.0. Mehrere stehen nur unter der GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) und werden unter der GPL ausgeliefert, unverändert bis auf die Umkodierung nach UTF-8; wo mehrere Lizenzen zur Wahl stehen, zeigt die Spalte diejenige, unter der ERATA weiterverteilt. Details: [dict/LICENSES.md](dict/LICENSES.md). Beim hr nennt die Upstream-Datei nur „LGPL/SISSL“; die LGPL-Version (2.1) ist dort also nicht angegeben.
- **Regeln.** Jede Sprache erhält zusätzlich 12 gemeinsame Regeln und 2 Stilprüfungen. Die Zahlen zählen Regelobjekte (viele bündeln mehrere Muster) und sagen nichts über die Korrektheit; Rumänisch ist am tiefsten abgedeckt, en, es, pt, fr, la und rmy haben nur wenige.
- Jedes andere Hunspell-Wörterbuch lässt sich als `.aff`-/`.dic`-Paar oder als ZIP/`.oxt`/`.xpi` mit genau einem Paar importieren; der Spracherkenner kennt nur die 27 oben genannten Sprachen. Höchstens vier Wörterbücher bleiben im Speicher (LRU); das gezippte Paket ist etwa 37 MB groß.

## Übersetzungen
Die Oberfläche, diese README und die Präsentationsseite gibt es in 27 Sprachen. Acht davon (ro, en, fr, it, es, pt, de, hu) sind die Kernsprachen des Projekts; siebzehn kamen in 0.4.0 hinzu und zwei (Esperanto und Latein) in 0.5.0. **Maschinelle Übersetzung, noch nicht von Muttersprachlern geprüft. Korrekturen sind willkommen: https://github.com/chiuta/ERATA/issues** Geringstes Vertrauen: Russinisch, Romani, Krimtatarisch, Jiddisch und Latein; mittleres: Armenisch und Albanisch. Die Dokumente unter `docs/l10n/` sind ebenfalls maschinell übersetzt; maßgeblich ist der englische Text. Die Übersetzung der Oberfläche fügt keine Rechtschreibprüfung hinzu: Was tatsächlich geprüft wird, zeigt die Tabelle oben.

## Datenschutz
Die gesamte Prüfung läuft innerhalb der Erweiterung. Es gibt keinen ERATA-Server, kein Konto, keine Telemetrie und keine Analysen, und die Erweiterung fordert keine Netzwerkberechtigung an. Die einzige Ausnahme ist die optionale, standardmäßig deaktivierte lokale Umformulierung, die einen Satz an einen von Ihnen gewählten Endpunkt auf `localhost`/`127.0.0.1` senden kann. Einstellungen, persönliches Wörterbuch und importierte Wörterbücher bleiben in `storage.local` und IndexedDB auf Ihrem Gerät. Passwort-, E-Mail- und Kartenfelder sowie mit `data-erata="off"` markierte Felder werden ignoriert. Getrennt davon fragt die Schaltfläche „Nach neuer Version suchen“ im Popup die Liste der Versionen bei `api.github.com` ab, nur wenn Sie sie drücken: GitHub sieht dann Ihre IP-Adresse, und kein Text von Ihnen wird gesendet. Details: [PRIVACY.md](PRIVACY.md).

## Installation
Vorerst wird ERATA aus dem Quellcode gebaut.
```bash
npm i && npm run dicts && npm run build
```
- **Voraussetzungen:** Chromium-basierte Browser (Chrome, Edge, Opera) ab Version 120; Firefox ab 142; Safari ab 17 (ungetestet).
- **Chrome / Edge / Opera:** `chrome://extensions` öffnen, Entwicklermodus aktivieren, „Entpackte Erweiterung laden“ wählen und `dist/chrome` auswählen.
- **Firefox:** `about:debugging` öffnen, „Temporäres Add-on laden“ wählen und `dist/firefox/manifest.json` auswählen.
- **Safari (über Xcode, nur macOS):** `xcrun safari-web-extension-converter dist/safari`, anschließend das erzeugte Xcode-Projekt bauen und starten. Die Safari-Version wurde vom Autor **nicht getestet**; siehe [docs/SAFARI.md](docs/SAFARI.md).

## Clean Room
ERATA enthält nichts aus Code, Regeln (XML/Java), Daten oder Meldungstexten von LanguageTool oder anderen Korrekturprogrammen und leitet nichts davon ab. Der Hunspell-Parser, die Regeln, die Spracherkennung und die Vorschlagsalgorithmen wurden von Grund auf geschrieben, nach öffentlichen Formatbeschreibungen und aus allgemeinem Wissen über Grammatik und Typografie. Die enthaltenen Wörterbücher sind eigenständige Hunspell-Projekte mit eigenen Lizenzen ([dict/LICENSES.md](dict/LICENSES.md)). Vollständige Methode: [CLEANROOM.md](CLEANROOM.md).

## Vergleich mit den Alternativen (kurz und ehrlich)
Ausführliche Fassung mit Quellen und Vorbehalten: [docs/COMPARISON.md](docs/COMPARISON.md). Die Angaben zu Mitbewerbern stammen von öffentlichen Seiten, abgerufen am 2026-11-18; was dort als *nicht verifiziert* markiert ist, ist nicht bestätigt.

- **LanguageTool, Grammarly, Microsoft Editor:** deutlich breitere grammatische Abdeckung in den großen Sprachen (LanguageTool veröffentlicht Regelzahlen im Tausenderbereich für Englisch, Französisch, Deutsch, Spanisch und Portugiesisch), dazu Funktionen für Klarheit und Umformulierung, Google Docs und Mobilgeräte. Sie senden Text standardmäßig an die Server des Anbieters. ERATA nicht.
- **Harper:** ebenfalls vollständig lokal und sehr aktiv, aber nur für Englisch.
- **Eingebaute Rechtschreibprüfung des Browsers:** im Basismodus lokal, nur Rechtschreibung, keine Grammatik.
- **Vale und LTeX+:** Werkzeuge für Entwickler (Editoren, Kommandozeile), keine Browser-Erweiterungen.
- **Wo ERATA nützlich ist:** eine lokale Erweiterung, die Rechtschreibung und gezielte Regeln für Rumänisch, Französisch, Spanisch, Portugiesisch und Englisch verbindet, mit Diakritika-Wiederherstellung, eigenen Regeln und importierten Wörterbüchern. Für Rumänisch deuten die gefundenen Quellen darauf hin, dass die etablierten Lösungen vergleichsweise schwach sind (Microsoft Editor: nur Rechtschreibung; die Projektseite von LanguageTool zeigt keine neueren Regeländerungen für Rumänisch); das beruht auf öffentlichen Angaben, nicht auf einem Vergleichstest.
- **Wo ERATA unterliegt:** ERATA hat etwa 270 sprachspezifische Regelobjekte, verteilt auf 27 Sprachen, dazu 12 gemeinsame Regeln und 2 Stilprüfungen (grobe, nicht geprüfte Zählung von Objekten), gegenüber Tausenden Regeln pro Hauptsprache bei LanguageTool; die meisten seit 0.4.0 hinzugekommenen Sprachen haben 5 bis 15 Regeln und stützen sich vor allem auf die Wörterbuch-Rechtschreibung. Eine Messung von Präzision/Recall an einem unabhängigen Korpus gibt es nicht: Die Evaluationssets hat der Autor geschrieben.

## Bekannte Grenzen
- Weit weniger Grammatikregeln als bei etablierten Korrekturprogrammen; keine statistische Ebene für Fehler mit real existierenden Wörtern.
- Es werden nur die ersten 80 000 Zeichen des Textes eines Feldes geprüft; der Rest bleibt ungeprüft.
- Kein Google Docs (Canvas-Editor), kein Mobilbetrieb, keine Desktop- oder Textverarbeitungs-Integration.
- Automatische Tests laufen nur in Chromium. Firefox besteht `web-ext lint`, wurde hier aber nicht in einem Browser ausgeführt. Safari ist ungetestet.
- Krimtatarisch, Russinisch und Romani haben nur Teil-Wortlisten: Die Rechtschreibprüfung ist standardmäßig aus und erzeugt eingeschaltet mehr Fehlalarme. Die übrigen Wörterbücher unterscheiden sich in Alter und Qualität (einige stammen von 2017–2019).
- Die mitgelieferten GPL-Wörterbücher stehen unter ihren eigenen Lizenzen, nicht unter Apache-2.0. Das Paket ist gezippt etwa 37 MB groß (entpackt etwa 150 MB), weil es 30 Wörterbücher enthält.
- Die Übersetzungen der Oberfläche und der Dokumente sind ungeprüfte maschinelle Übersetzungen, und die Evaluationssets hat der Autor geschrieben; sie sind kein unabhängiger Maßstab.
- Kein unabhängiges Barrierefreiheits-Audit.
- Das Projekt ist neu (erste Versionen vom 18. November 2026): noch keine Nutzerschaft, keine Erfahrungswerte.

## Entwicklung
Erfordert Node.js >= 24.
```bash
npm i            # Abhängigkeiten installieren
npm run dicts    # Hunspell-Wörterbücher nach dict/ kopieren
npm test         # Unit-Tests
npm run build    # erzeugt dist/chrome, dist/firefox, dist/safari
```
`npm run pack` erstellt zusätzlich `.zip`-Archive.

## Mitgelieferte Wörterbücher und die GPL

Die Wörterbücher sind Daten Dritter unter eigenen Lizenzen (nicht Apache-2.0); mehrere stehen ausschließlich unter der GPL. Wer das Paket weitergibt, muss diese Lizenzen einhalten. Vollständige, maßgebliche Erläuterung (auf Englisch): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Lizenz
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Siehe [LICENSE](LICENSE). Die enthaltenen Wörterbücher behalten ihre eigenen Lizenzen ([dict/LICENSES.md](dict/LICENSES.md)).

## Unterstützung
Wenn ERATA Ihnen nützt, können Sie die Entwicklung unterstützen: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Qualität und Sicherheit

Schwachstellen melden: [SECURITY.md](SECURITY.md). Aktualisierung der Abhängigkeiten: Dependabot. Hinweise zum Teststand (auf Englisch): [README.md](README.md#quality-and-security).
