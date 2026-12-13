# ERATA — Clean-Room-Methodik

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · **Deutsch** · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Version: 0.5.1 · Zuletzt aktualisiert: 28. November 2026

ERATA ist von Grund auf neu geschrieben. Es **enthält weder** den Code, die Regeln (XML/Java), die Daten oder die Meldungstexte von LanguageTool oder einem anderen Korrekturprogramm, **noch ist es davon abgeleitet**.

## Was getan wurde
- **Die Hunspell-Engine** (`src/core/hunspell.js`) ist unsere eigene Implementierung des Formats `.aff`/`.dic`, geschrieben nach der öffentlichen Beschreibung des Formats (Präfixe, Suffixe, Fortsetzungsflags, Komposition, REP, MAP, KEY, TRY, ICONV und weitere).
- **Die Regeln** (`src/core/rules/*.js`) wurden eigenständig verfasst, aus dem allgemeinen Wissen über Grammatik, Rechtschreibung und Typografie der jeweiligen Sprache (normative Grammatiken und Rechtschreibregelwerke), jede als JavaScript-Funktion oder als eigene Tabelle.
- **Die Spracherkennung** (`src/core/langid.js`) nutzt Schrifterkennung sowie von Hand geschriebene Listen von Funktionswörtern und charakteristischen Buchstaben.
- **Die Vorschläge** (gewichtete Damerau-Levenshtein-Distanz, Varianten mit diakritischen Zeichen, REP, Worttrennung) sind unsere eigenen Algorithmen.
- **Die Evaluationsdaten** unter `test/eval/` (korrekte Korpora, annotierte Fehlersammlungen, Fragmente für die Spracherkennung) wurden vom Projekt selbst geschrieben.

## Was NICHT getan wurde
- Keine Datei aus dem LanguageTool-Repository wurde geöffnet, kopiert oder übersetzt.
- Keine Regelkennungen, Meldungsformulierungen oder Beispielsammlungen anderer Projekte wurden übernommen.
- Keine N-Gramme oder Modelle von LanguageTool oder anderen Korrekturprogrammen wurden verwendet.
- Der Vergleich in `docs/COMPARISON.md` stützt sich ausschließlich auf öffentliche Produktseiten, Dokumentation und Store-Einträge.

## Wörterbücher sind Daten Dritter
Die Wörterbücher in `dict/` sind **nicht** Teil des Clean-Room-Codes und stehen **nicht** unter der Apache-2.0-Lizenz von ERATA. Sie sind unabhängige Hunspell-Projekte, die als separate Datendateien unter ihren eigenen Lizenzen (GPL, LGPL, MPL, BSD, MIT und anderen) ausgeliefert werden, und ERATA liest sie mit seinem eigenen Parser. `dict/LICENSES.md` nennt für jede Datei die Quelle, die Version, das Datum des Upstream-Stands und die Lizenz.

Drei Wörterbücher gab es nicht als fertige Hunspell-Projekte; sie wurden **von diesem Projekt aus freien Quellen erstellt**, mit Quellenangabe: Krimtatarisch (Formen, die mit dem freien Apertium-Analysator erzeugt wurden, sowie freie Texte), Russinisch und Romani (Wortlisten aus freien lexikalischen Ressourcen und freien Texten). Jeder Eintrag stammt aus einer angegebenen Quelle; es wurden keine Wörter erfunden. Es handelt sich um Wortlisten mit teilweiser Abdeckung, und die Build-Skripte liegen in `tools/dict-extra/`.

## Übersetzungen
Die Oberfläche, das README, die Präsentationsseite und diese Dokumente liegen in 27 Sprachen vor. Abgesehen von den acht Kernsprachen sind die Übersetzungen eigenständige maschinelle Übersetzungen der projekteigenen englischen Texte und wurden noch nicht von Muttersprachlern geprüft.

## Regeln für Beiträge
1. Schreiben Sie die Regel aus Ihrer eigenen Kenntnis der Sprache, nicht in Anlehnung an ein anderes Korrekturprogramm.
2. Fügen Sie Tests hinzu: Sätze, die die Regel markieren muss, und korrekte Sätze, die sie nicht markieren darf, in `test/`.
3. Wenn Sie eine Grammatik oder ein normatives Wörterbuch herangezogen haben, nennen Sie es in der Commit-Nachricht.
4. Ein neues Wörterbuch braucht eine eindeutige freie Lizenz und eine dokumentierte Quelle.
