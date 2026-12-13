# ERATA — Metodologia clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · **Italiano** · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Versione: 0.5.1 · Ultimo aggiornamento: 28 novembre 2026

ERATA è scritto da zero. **Non contiene né deriva** dal codice, dalle regole (XML/Java), dai dati o dai testi dei messaggi di LanguageTool o di qualsiasi altro correttore.

## Che cosa è stato fatto
- **Il motore Hunspell** (`src/core/hunspell.js`) è una nostra implementazione del formato `.aff`/`.dic`, scritta a partire dalla descrizione pubblica del formato (prefissi, suffissi, flag di continuazione, composizione, REP, MAP, KEY, TRY, ICONV e altri).
- **Le regole** (`src/core/rules/*.js`) sono state scritte in modo originale, a partire dalla conoscenza generale della grammatica, dell'ortografia e della tipografia di ciascuna lingua (grammatiche e ortografie normative), ognuna come funzione JavaScript o come tabella nostra.
- **Il rilevamento della lingua** (`src/core/langid.js`) usa il rilevamento del sistema di scrittura ed elenchi, compilati a mano, di parole funzionali e di lettere distintive.
- **I suggerimenti** (distanza di Damerau–Levenshtein pesata, varianti con diacritici, REP, divisione delle parole) sono algoritmi nostri.
- **I dati di valutazione** in `test/eval/` (corpora corretti, insiemi di errori etichettati, frammenti per il rilevamento) sono stati scritti dal progetto stesso.

## Che cosa NON è stato fatto
- Nessun file del repository di LanguageTool è stato aperto, copiato o tradotto.
- Non sono stati riprodotti identificatori di regole, formulazioni di messaggi né insiemi di esempi di altri progetti.
- Non sono stati usati n-grammi né modelli di LanguageTool o di altri correttori.
- Il confronto in `docs/COMPARISON.md` si basa soltanto su pagine di prodotto pubbliche, documentazione e schede dei negozi di estensioni.

## I dizionari sono dati di terze parti
I dizionari in `dict/` **non** fanno parte del codice clean-room e **non** sono sotto la licenza Apache-2.0 di ERATA. Sono progetti Hunspell indipendenti, distribuiti come file di dati separati con le rispettive licenze (GPL, LGPL, MPL, BSD, MIT e altre), ed ERATA li legge con un proprio parser. `dict/LICENSES.md` elenca, per ogni file, la fonte, la versione, la data upstream e la licenza.

Tre dizionari non esistevano come progetti Hunspell già pronti e sono stati **costruiti da questo progetto a partire da fonti libere**, con attribuzione: tataro di Crimea (forme generate con l'analizzatore libero Apertium, più testi liberi), ruteno e romaní (elenchi di parole da risorse lessicali libere e da testi liberi). Ogni voce proviene da una fonte citata; nessuna parola è stata inventata. Sono elenchi di parole a copertura parziale, e gli script di costruzione si trovano in `tools/dict-extra/`.

## Traduzioni
L'interfaccia, il README, la pagina di presentazione e questi documenti esistono in 27 lingue. A parte le otto lingue principali, le traduzioni sono traduzioni automatiche originali dei testi inglesi del progetto e non sono ancora state riviste da madrelingua.

## Regole per i contributi
1. Scrivi la regola in base alla tua conoscenza della lingua, non seguendo un altro correttore.
2. Aggiungi dei test: frasi che la regola deve segnalare e frasi corrette che non deve segnalare, in `test/`.
3. Se hai consultato una grammatica o un dizionario normativo, citalo nel messaggio di commit.
4. Un nuovo dizionario richiede una licenza libera chiara e una fonte documentata.
