# Änderungsprotokoll

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · **Deutsch** · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Version: 0.5.2 · Zuletzt aktualisiert: 26. Dezember 2026

## 0.5.2 — 2026-12-26
### Hinzugefügt
- Schaltfläche **„Nach neuer Version suchen“** im Popup, in allen 27 Oberflächensprachen. Nur beim Drücken fragt sie bei `api.github.com` die Liste der Versionen ab und meldet, ob es eine neuere gibt; nichts wird heruntergeladen oder installiert. GitHub sieht dann Ihre IP-Adresse. Die Content-Security-Policy erlaubt jetzt auch Verbindungen zu `api.github.com` und zu keiner anderen externen Adresse; keine neue Berechtigung.

## 0.5.1 — 2026-11-28
### Geändert
- **Sicherheitsaudit.** Die Nachrichtenübermittlung zwischen Seitenskript und Hintergrundskript ist eingeschränkt; eine Content-Security-Policy sperrt die Erweiterungsseiten (keine entfernten Skripte, Frames oder Daten); das optionale Umformulieren mit lokalem Modell akzeptiert nur einfache http-Adressen `localhost` / `127.0.0.1`, ohne Zugangsdaten, und lehnt Weiterleitungen ab; der Build ist reproduzierbar und schlägt bei jedem anderen Netzwerkaufruf, eval oder HTML-Injektion fehl; `LICENSE` und `NOTICE` liegen dem Paket bei; CI-Aktionen sind auf Commit-SHAs festgelegt.
- **Wörterbuch-Lizenzen.** Für jedes Wörterbuch werden Lizenzhinweise mitgeliefert; Bulgarisch wird nun unter GPL-2.0 weitergegeben (die festgelegte Upstream-Revision enthält nur diesen Text; die Dreifachlizenz ist nur durch npm-Metadaten belegt) und kommt auf die „nur GPL“-Liste; beim Kroatischen vermerkt die README, dass die LGPL-Version upstream nicht angegeben ist.

### Behoben
- **Dokumentation, Übersetzungen und Website:** Safari-Installationsbefehl (`dist/safari`), veraltete oder ungeprüfte Aussagen in den Vergleichen, Größen und Versionen, eine Voraussetzungszeile, Korrekturen gemischter Schriften und der Terminologie in Oberfläche und READMEs, ein Datenschutztext passend zu den tatsächlichen Berechtigungen, Meta-Tags der Website, Rechts-nach-links-Layout und Überlauf auf kleinen Bildschirmen.
- Diverse Korrekturen aus den Audits von Engine und Erweiterung.

## 0.5.0 — 2026-11-28
### Hinzugefügt
- **27 Sprachen**: Esperanto und Latein kommen zu den 25 der Version 0.4.0 hinzu (Oberfläche, README, Präsentationsseite, Regelpakete, Wörterbücher). Ihre Übersetzungen sind maschinelle Übersetzungen, die noch nicht von Muttersprachlern geprüft wurden (geringstes Vertrauen: Latein sowie rue, rmy, crh, yi; mittleres: hy, sq).
- **Mitgelieferte Hunspell-Wörterbücher für alle 27 Sprachen** (30 Wörterbuchdateien: en-GB, pt-PT und lateinschriftliches Serbisch sind Varianten). Zuvor waren nur ro, en, fr, es und pt enthalten. Jedes Wörterbuch behält seine eigene Lizenz, aufgeführt mit Version, Datum des Originals und SHA-256 in `dict/LICENSES.md` und `dict/meta.json`; mehrere stehen ausschließlich unter der GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) und werden unter der GPL ausgeliefert, nicht unter MIT.
- **Teilweise Wortlisten**, vom Projekt aus freien Quellen für Krimtatarisch, Russinisch und Romani erstellt (Abdeckung etwa 92–94 % eines Textes derselben Domäne, 44–67 % eines Fachtextes). Die Rechtschreibprüfung mit ihnen ist **standardmäßig aus**; eine Option aktiviert sie und zeigt nur dezente Hinweise.
- Eigene Regelpakete für alle 27 Sprachen (etwa 270 sprachspezifische Regelobjekte, dazu 12 gemeinsame Regeln und 2 Stilprüfungen); die Pakete für Deutsch und Italienisch wuchsen von einer Handvoll auf 13 bzw. 11 Regeln. Register erzeugt mit `npm run rules`.
- **Wörterbuchimport aus einer ZIP-Datei** (`.zip`, `.oxt`, `.xpi`), die genau eine `.aff` und eine `.dic` enthält, zusätzlich zum Dateipaar; gelesen von einem minimalen eingebauten ZIP-Leser, es wird nichts auf die Festplatte geschrieben.
- Spracherkennung auf alle 27 Sprachen ausgeweitet, mit einem Bewertungssatz kurzer Fragmente.
- Dokumentation aktualisiert: README-Tabelle aus `dict/meta.json` erzeugt, `docs/COMPARISON.md` auf den neuesten Stand gebracht, Sprachleisten in jedem übersetzten Dokument (`node scripts/doc-bars.mjs`).

### Geändert
- Wörterbücher werden verzögert geladen, bei der ersten Verwendung einer Sprache, und höchstens vier bleiben im Speicher (LRU, mit Schutz für kürzlich verwendete und einer harten Obergrenze), sodass ein Dokument in mehreren Sprachen sie nicht bei jedem Absatz neu lädt. Das Paket wuchs von etwa 3 MB auf etwa 37 MB komprimiert.
- Hunspell-Engine: gleichlautende Einträge behalten ihre eigenen Flags, Kombinationen aus Präfix und Suffix, Zirkumfixe, Komposita in polynomieller Zeit, griechische Großbuchstaben ohne Tonos, Apostroph-Suffixe in Turksprachen, optionale Makrons im Lateinischen, gleichwertige jiddische Schreibweisen.

### Behoben
- Eine Sprachregel, die für denselben Bereich einen Ersatz vorschlägt, hat jetzt Vorrang vor dem generischen Rechtschreibalarm; eine reine Groß-/Kleinschreibungsänderung wird nicht mehr als sichere Korrektur angeboten (nie im Deutschen, wo Großbuchstaben Substantive kennzeichnen).
- Die Rechtschreibprüfung prüft nur Wörter, die in einer Schrift der Absatzsprache geschrieben sind; Bindestrich-Komposita melden nur die unbekannten Teile.
- Regeln: falsch positive und falsch negative Treffer in mehreren gemeinsamen sowie in deutschen und italienischen Regeln behoben.

### Bekannte Lücken
- Alle Übersetzungen der Oberfläche und der Dokumente sind ungeprüfte maschinelle Übersetzungen; der englische Text ist maßgeblich.
- Die Bewertungssätze stammen vom Autor; es gibt keinen unabhängigen Benchmark. Die Regelpakete sind in den meisten Sprachen klein.
- Firefox wird per Lint geprüft, nicht ausgeführt; Safari ist ungetestet. Teilweise Wortlisten erzeugen bei Aktivierung mehr Fehlalarme.

## 0.4.1 — 2026-11-28
### Behoben
- Unterstreichungen und die Hover-Karte waren in `<input>`-Elementen unter Chrome 159 um das Padding des Feldes verschoben, da dieser für Eingabefelder über `clientLeft`/`clientWidth` die Content-Box (nicht die Padding-Box) meldet. Die Feldbox wird jetzt so abgeleitet, dass sie mit beiden Verhaltensweisen funktioniert. Entdeckt, als das Chromium-Audit in der CI mit einem neueren Browser lief.
- Testsuite: Subpixel-(LCD-)Glättung des Textes hinterließ rötliche Säume, die die Pixelprüfungen auf dem CI-Runner als Unterstreichungen zählten; das Audit deaktiviert sie nun und ist in der CI wieder blockierend. Screenshots von Fehlschlägen und Geometriediagnosen werden aufbewahrt.

## 0.4.0 — 2026-11-27
### Hinzugefügt
- Oberfläche, README und Präsentationsseite in **25 Sprachen**: die 8 Kernsprachen plus die Sprachen der nationalen Minderheiten Rumäniens (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Die 17 neuen sind maschinelle Übersetzungen, die noch nicht von Muttersprachlern geprüft wurden (geringstes Vertrauen: rue, rmy, crh, yi; mittleres: hy, sq). Store-Metadaten (`_locales`) nur für Gebietsschemata, die die Browser-Stores akzeptieren. Jiddisch wird von rechts nach links gesetzt.
- Tastaturzugriff: `Alt+Shift+Space` öffnet Vorschläge am Cursor, `Alt+Shift+M` öffnet das Feldmenü; Fokusfalle, Esc, Fokuswiederherstellung, lokalisierte ARIA-Beschriftungen.
- `npm run eval`: Precision/Recall/F1 pro Sprache und pro Regel auf einem vom Autor geschriebenen, gelabelten Satz (nicht unabhängig), Fehlalarme pro 1000 Wörter auf vom Autor geschriebenen korrekten Korpora, Spracherkennungsrate.
- Die Präsentationsseite wird jetzt aus `docs/index.src.html` + `docs/i18n/*.js` zusammengebaut (`npm run site`); die Oberflächentexte liegen in `extension/i18n/*.js`.

### Behoben (zweites Adversarial-Audit)
- Engine: quadratische Laufzeit bei 1-MB-Eingaben (Satztrennung, Wortumgebungsprüfung, RO_SA): von über 120 s auf unter 4 s; hartes Zeitbudget.
- Hunspell: Endlosschleife bei `REP ^`/`$`, exponentielle Komposita, langsame französische Vorschläge (~1,2 s auf ~0,2 s); fehlerhafte/BOM-/CRLF-/UTF-16-/Altkodierungs-Wörterbücher werden mit Warnungen geladen, statt eine Ausnahme auszulösen.
- Regeln: falsch positive/negative Treffer in EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; Eigennamen und fremdsprachige Zitate lösen keine Rechtschreibalarme mehr aus; drei nicht idempotente `fixAll`-Fälle.
- Spracherkennung bei kurzen Fragmenten (3–50 Wörter): von 76,9 % auf 97,5 % im Satz des Autors.
- Cache: Signaturkollisionen, veraltete Ergebnisse nach Invalidierung, Vergiftung durch ein fehlerhaftes Wörterbuch; Optionen bereinigt; unsichere (ReDoS-)Benutzerregeln werden in der Engine und in der Erweiterung abgewiesen, mit lokalisierter Meldung.
- Erweiterung: Oberfläche unsichtbar unter modalem `<dialog>`/Popover/Vollbild (jetzt in der obersten Ebene); Unterstreichungen fehlten unter strikter CSP; falsche Geometrie unter CSS-Transformationen, Zoom, vertikalem Text, RTL und abgeschnittenen Scroll-Containern; IME-Komposition, natives Rückgängigmachen und Auswahl geschützt; schlafender/verwaister Service Worker behandelt (Wiederholung, Abzeichen „Verbindung verloren“).
- Datenschutz: Ein auf Text umgeschaltetes Passwortfeld („Passwort anzeigen“) bleibt ausgeschlossen; die Erkennung sensibler Felder nutzt `type`/`autocomplete`/`inputmode` statt eines breiten regulären Ausdrucks auf den Namen; das Netzwerkprotokoll zeigt 0 externe Anfragen der Erweiterung.
- Barrierefreiheit: AA-Kontrastpalette, Korrekturen für den erzwungenen Farbmodus, Zustand „Prüfung läuft …“.

### Bekannte Lücken
- Engine-Meldungen (Regelerklärungen) sind nur in der geprüften Sprache/Englisch lokalisiert, nicht in den 25 Oberflächensprachen.
- Die Bewertungssätze stammen vom Autor; es gibt keinen unabhängigen Benchmark. Keine Rechtschreibprüfung für Ungarisch oder andere Minderheitensprachen: Die Übersetzung der Oberfläche fügt kein Wörterbuch hinzu.
- Firefox wird per Lint geprüft, nicht ausgeführt; Safari ist ungetestet. Ein gedrehtes contenteditable hat keine Unterstreichungen; winzige iframes schneiden die Karte ab.

## 0.3.0 — 2026-11-18
- Adversarial-Audit von Engine, Regeln und Erweiterung.
- `docs/COMPARISON.md` hinzugefügt: ein adversarialer, mit Quellen belegter Vergleich mit den Alternativen (nicht überprüfte Fakten sind gekennzeichnet).
- Oberfläche in 8 Sprachen verfügbar: ro, en, fr, it, es, pt, de, hu.
- Dokumentation in 8 Sprachen (README.md plus README.ro/fr/it/es/pt/de/hu.md); das README gibt nun korrekt an, dass ro, en, fr, es und pt eigene Regelpakete haben und de und it minimale.
- Ungarisch: nur Oberfläche, vorerst keine Rechtschreibprüfung und keine Regeln (in der Dokumentation offen angegeben).
- Eine Präsentationsseite hinzugefügt.
- Lizenzzeile aktualisiert auf „Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)“.

### Behoben
- Engine: quadratischer Tokenizer bei langen Abfolgen (4,7 s -> 47 ms), katastrophales Backtracking in SENTENCE_CAPITAL und RO_VIRGULA_DAR, Überlappungsauflösung in O(n^2), Trefferobergrenze pro Absatz, binäre Suche in geschützten Bereichen.
- Engine: Der Ergebnis-Cache ist jetzt auf das gesamte persönliche Wörterbuch geschlüsselt.
- Erweiterung: beschädigte gespeicherte Einstellungen werden bereinigt; unsichere/ReDoS-Regex-Benutzerregeln werden abgewiesen; der Wörterbuchimport toleriert unbekannte Kodierungen (cp1250 usw.).
- Oberfläche: Italienisch, Portugiesisch, Deutsch und Ungarisch hinzugefügt (8 Sprachen), lokalisierter Name/lokalisierte Beschreibung der Erweiterung (_locales).
- Bekannte Lücken: reine Tastaturnavigation von Karte/Panel, IME, Neupositionierung in verschachtelten Scrollbereichen, einige aria-Texte noch nicht lokalisiert; Ungarisch hat noch keine Rechtschreibprüfung.

## 0.2.0 — 2026-11-18
- ro: 11 neue Regeln (Klitika, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y“, Vokativ, Komposita).
- pt: Regeln; de und it: Regelpakete (vom Benutzer importiertes Wörterbuch).
- Build-Ziel für Safari (ungetestet) und macOS-Workflow.

## 0.1.0 — 2026-11-18
- Clean-Room-Engine: eigener Hunspell-Parser, Vorschläge, Spracherkennung pro Absatz.
- Sprachen: ro, en (US/GB), fr, es, pt (Rechtschreibung); eigene Regeln für ro, en, fr, es.
- Wiederherstellung von Diakritika (ro/fr/es/pt) und „Alles korrigieren“.
- MV3-Erweiterung: textarea, input, contenteditable; Popup, Einstellungen, Textstudio.
- Persönliches Wörterbuch, eigene Regeln (Regex), Import von Hunspell-Wörterbüchern, optionales lokales Umformulieren.
