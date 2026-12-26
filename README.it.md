# ERATA — correttore offline per il browser

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versione: 0.5.2 · Ultimo aggiornamento: 26 dicembre 2026

ERATA è un’estensione per il browser che controlla ortografia, grammatica, punteggiatura e tipografia **interamente sul tuo dispositivo**. Nessun account, nessun server, nessuna telemetria: il testo non lascia mai il tuo computer. È sviluppata in modalità clean-room (vedi [CLEANROOM.md](CLEANROOM.md)) e rilasciata con licenza Apache-2.0.

## Funzioni
- Funziona nei campi `textarea`, `input` e `contenteditable`, compresi gli editor avanzati. Le sottolineature sono disegnate su un livello separato e **non modificano mai il DOM della pagina**.
- **Rilevamento della lingua per paragrafo**: i brani in lingua straniera non generano falsi allarmi.
- **Rumeno in profondità**: ș/ț con la virgola sottoscritta invece della cediglia, «să/sa», «într-un», «între 5 și 10», virgola prima di «dar/însă», mesi in minuscolo, pleonasmi, clitici e altro.
- **Ripristino dei segni diacritici** (ro, fr, es, pt), solo quando la correzione è inequivocabile.
- Indicatori accessibili: i tipi di errore si distinguono anche per la forma della linea (ondulata, continua, tratteggiata, punteggiata), non solo per il colore.
- Dizionario personale, regole personalizzate (regex), interruttore per sito, importazione/esportazione delle impostazioni, importazione di qualsiasi dizionario Hunspell.
- Pagina Studio di testo, «Correggi tutto», indice di leggibilità, due controlli di stile (frasi molto lunghe, ripetizioni ravvicinate).
- Riformulazione facoltativa tramite un modello **locale** (endpoint compatibile con OpenAI, solo su `localhost`), disattivata per impostazione predefinita.
- Interfaccia in 27 lingue: le 8 di base (ro, en, fr, it, es, pt, de, hu), le lingue delle minoranze nazionali della Romania e, novità della 0.5.0, esperanto e latino. La lingua dell’interfaccia è indipendente dalla lingua controllata.

Scorciatoie: `Alt+Shift+F` corregge tutto nel campo attivo, `Alt+Shift+E` attiva o disattiva ERATA sul sito corrente. Tastiera: Alt+Maiusc+Spazio suggerimenti · Alt+Maiusc+M menu · Esc chiudi.

## Tutte le opzioni e le funzioni
Tutto ciò che si può impostare o usare, in un unico posto.

- **Categorie di controllo.** Ortografia, grammatica, punteggiatura, tipografia e stile si possono attivare o disattivare separatamente.
- **Lingue.** Rilevamento automatico per paragrafo, oppure lingua forzata per un campo (menu del campo, Studio di testo); lingua predefinita; variante dell’inglese: US + GB, solo US o solo GB.
- **Interfaccia.** 27 lingue dell’interfaccia, indipendenti dalla lingua controllata; layout da destra a sinistra per lo yiddish.
- **Suggerimenti di stile.** Soglia per «frase lunga» (15–120 parole, predefinita 40) e segnalazione delle ripetizioni ravvicinate.
- **Dizionario personale e ignorare.** Aggiungere una parola, ignorare una segnalazione, disattivare una regola (riattivabile dalle impostazioni), disattivare ERATA su un sito; un interruttore generale.
- **Regole personali.** Regole regex proprie con schema, sostituzione, messaggio e lingua; gli schemi pericolosi o troppo complessi vengono rifiutati.
- **Dizionari.** Stato del dizionario di ciascuna delle 27 lingue; importazione di un dizionario Hunspell (.aff + .dic, oppure ZIP/.oxt/.xpi) e rimozione successiva; ortografia facoltativa con elenchi parziali di parole.
- **Correggi tutto e diacritici.** «Correggi tutto», ripristino dei diacritici (ro, fr, es, pt) e pagina Studio di testo con pulsante di copia.
- **Riscrittura locale.** Disattivata per impostazione predefinita: nome del modello ed endpoint solo su localhost; il browser chiede il permesso.
- **Nel campo.** Badge nel campo attivo o no; nascondere il correttore nativo del browser; i campi marcati `data-erata="off"` vengono saltati.
- **Copia di sicurezza.** Esportazione e importazione di tutte le impostazioni in un file JSON.
- **Scorciatoie.** Alt+Shift+F correggi tutto · Alt+Shift+E attiva/disattiva su questo sito · Alt+Shift+Space suggerimenti · Alt+Shift+M menu · Esc chiudi.
- **Accessibilità.** I segni si distinguono per la forma della linea; l’interfaccia segue tema scuro, contrasto elevato, colori forzati e riduzione del movimento del sistema; utilizzabile da tastiera; le correzioni sono annunciate agli screen reader.

## Lingue supportate — cosa c’è davvero
Dalla 0.5.0 ognuna delle 27 lingue ha un dizionario incluso, ma qualità, età e licenza variano molto. La tabella è generata da `dict/meta.json` (fonte di verità, insieme a `dict/LICENSES.md`); «Regole» conta gli oggetti-regola specifici della lingua.

| Lingua | Ortografia | Versione del dizionario | Data a monte | Licenza usata | Qualità | Regole |
|---|---|---|---|---|---|---|
| English (en) | incluso | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | completo | 5 |
| Română (ro) | incluso | 3.3.10 | 2026-07-27 | MPL-1.1 | completo | 18 |
| Français (fr) | incluso | 7.7 | 2026-07-04 | MPL-2.0 | completo | 5 |
| Italiano (it) | incluso | 5.1.1 | 2022-11-11 | GPL-3.0 | completo | 11 |
| Español (es) | incluso | 2.9 | 2025-02-13 | MPL-1.1 | completo | 3 |
| Português (pt) | incluso | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | completo | 2 |
| Deutsch (de) | incluso | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | completo | 13 |
| Magyar (hu) | incluso | 1.9 | 2025-12-16 | MPL-2.0 | completo | 12 |
| Українська (uk) | incluso | 6.7.5 | 2026-02-25 | MPL-1.1 | completo | 15 |
| Türkçe (tr) | incluso | 1.1.1 | 2023-12-30 | MPL-2.0 | completo | 13 |
| Qırımtatarca (crh) | incluso, disattivato per impostazione predefinita | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | lista di parole | 6 |
| Русский (ru) | incluso | 1.0.9 | 2026-08-19 | MPL-2.0 | completo | 15 |
| Српски (sr) | incluso | 2019-04 | 2019-04-20 | MPL-2.0 | completo | 13 |
| Slovenčina (sk) | incluso | 2.4.8 | 2024-09-13 | MPL-1.1 | completo | 11 |
| Български (bg) | incluso | 4.x | 2018-06-29 | GPL-2.0 | completo | 14 |
| Hrvatski (hr) | incluso | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | completo | 12 |
| Ελληνικά (el) | incluso | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | completo | 12 |
| ייִדיש (yi) | incluso | 9f537e5 | 2017-05-11 | GPL-3.0 | completo | 6 |
| Čeština (cs) | incluso | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | completo | 13 |
| Polski (pl) | incluso | 20260511 | 2026-06-10 | MPL-1.1 | completo | 11 |
| Հայերեն (hy) | incluso | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | completo | 13 |
| Русиньскый (rue) | incluso, disattivato per impostazione predefinita | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | lista di parole | 6 |
| Shqip (sq) | incluso | 1.26.11 | 2026-11-06 | GPL-3.0 | completo | 9 |
| Македонски (mk) | incluso | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | completo | 10 |
| Romani (rmy) | incluso, disattivato per impostazione predefinita | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | lista di parole | 5 |
| Esperanto (eo) | incluso | 2021-04 | 2021-04-11 | GPL-2.0 | completo | 11 |
| Latina (la) | incluso | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | completo | 5 |

- **Qualità.** *Completo* indica un vero dizionario Hunspell. *Lista di parole* (crh, rmy, rue) è una lista parziale costruita da questo progetto da fonti libere: copre circa il 92–94% di un testo dello stesso ambito, ma solo il 44–67% di un testo tecnico. L’ortografia con queste tre è **disattivata per impostazione predefinita**; se la attivi nelle opzioni mostra solo suggerimenti discreti, con più falsi allarmi.
- **Licenze.** I dizionari sono dati di terzi con licenze proprie, non Apache-2.0. Diversi sono solo GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) e sono distribuiti sotto GPL, non modificati salvo la conversione in UTF-8; dove sono offerte più licenze, la colonna indica quella con cui ERATA li ridistribuisce. Dettagli: [dict/LICENSES.md](dict/LICENSES.md). Per l’hr, il file originale dice solo «LGPL/SISSL», quindi la versione della LGPL (2.1) non vi è specificata.
- **Regole.** Ogni lingua riceve anche 12 regole comuni e 2 controlli di stile. I numeri contano oggetti-regola (molti raggruppano più schemi) e non dicono nulla sulla correttezza; il rumeno è il più approfondito, mentre en, es, pt, fr, la e rmy ne hanno solo poche.
- Qualsiasi altro dizionario Hunspell può essere importato come coppia `.aff` + `.dic` o come pacchetto ZIP/`.oxt`/`.xpi` con una sola coppia; il rilevatore di lingua conosce solo le 27 lingue sopra. Al massimo quattro dizionari restano in memoria (LRU); il pacchetto compresso è di circa 37 MB.

## Traduzioni
L’interfaccia, questo README e la pagina di presentazione esistono in 27 lingue. Otto (ro, en, fr, it, es, pt, de, hu) sono le lingue di base del progetto; diciassette sono state aggiunte nella 0.4.0 e due (esperanto e latino) nella 0.5.0. **Traduzione automatica, non ancora rivista da un madrelingua. Le correzioni sono benvenute: https://github.com/chiuta/ERATA/issues** Affidabilità più bassa: ruteno, romaní, tataro di Crimea, yiddish e latino; media: armeno e albanese. Anche i documenti in `docs/l10n/` sono traduzioni automatiche, e fa fede il testo inglese. Tradurre l’interfaccia non aggiunge il controllo ortografico: vedi la tabella sopra per ciò che viene davvero verificato.

## Privacy
Tutto il controllo avviene all’interno dell’estensione. Non esistono server ERATA, account, telemetria né strumenti di analisi, e l’estensione non richiede permessi di rete. L’unica eccezione è la riformulazione locale, facoltativa e disattivata per impostazione predefinita, che può inviare una frase a un endpoint su `localhost`/`127.0.0.1` scelto da te. Impostazioni, dizionario personale e dizionari importati restano in `storage.local` e IndexedDB, sul tuo dispositivo. I campi password, e-mail e carta, e quelli contrassegnati con `data-erata="off"`, vengono ignorati. A parte, il pulsante «Cerca una nuova versione» del popup chiede a `api.github.com` l’elenco delle versioni pubblicate, solo quando lo premi: GitHub vede allora il tuo indirizzo IP e nessun tuo testo viene inviato. Dettagli: [PRIVACY.md](PRIVACY.md).

## Installazione
Per ora ERATA si compila dai sorgenti.
```bash
npm i && npm run dicts && npm run build
```
- **Requisiti:** browser basati su Chromium (Chrome, Edge, Opera) versione 120 o successiva; Firefox 142 o successivo; Safari 17 o successivo (non testato).
- **Chrome / Edge / Opera:** apri `chrome://extensions`, attiva la modalità sviluppatore, scegli «Carica estensione non pacchettizzata» e seleziona `dist/chrome`.
- **Firefox:** apri `about:debugging`, scegli «Carica componente aggiuntivo temporaneo» e seleziona `dist/firefox/manifest.json`.
- **Safari (tramite Xcode, solo macOS):** `xcrun safari-web-extension-converter dist/safari`, poi compila ed esegui il progetto Xcode generato. La versione per Safari **non è stata testata** dall’autore; vedi [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA non contiene e non deriva nulla dal codice, dalle regole (XML/Java), dai dati o dai messaggi di LanguageTool o di altri correttori. Il parser Hunspell, le regole, il rilevatore di lingua e gli algoritmi dei suggerimenti sono stati scritti da zero, a partire da descrizioni pubbliche del formato e da conoscenze generali di grammatica e tipografia. I dizionari inclusi sono progetti Hunspell indipendenti, con licenze proprie ([dict/LICENSES.md](dict/LICENSES.md)). Metodo completo: [CLEANROOM.md](CLEANROOM.md).

## Confronto con le alternative (breve e onesto)
Versione completa, con fonti e riserve: [docs/COMPARISON.md](docs/COMPARISON.md). I dati sui concorrenti provengono da pagine pubbliche consultate il 2026-11-18; ciò che vi è indicato come *non verificato* non è confermato.

- **LanguageTool, Grammarly, Microsoft Editor:** copertura grammaticale molto più ampia nelle lingue principali (LanguageTool pubblica numeri di regole nell’ordine delle migliaia per inglese, francese, tedesco, spagnolo e portoghese), più funzioni di chiarezza e riscrittura, Google Docs e dispositivi mobili. Per impostazione predefinita inviano il testo ai server del fornitore. ERATA no.
- **Harper:** anch’esso completamente locale e molto attivo, ma solo per l’inglese.
- **Controllo ortografico nativo del browser:** locale nella modalità di base, solo ortografia, nessuna grammatica.
- **Vale e LTeX+:** strumenti per sviluppatori (editor, riga di comando), non estensioni per il browser.
- **Dove ERATA è utile:** un’estensione locale che unisce ortografia e regole mirate per rumeno, francese, spagnolo, portoghese e inglese, con ripristino dei diacritici, regole personalizzate e dizionari importati. Per il rumeno, le fonti trovate suggeriscono che le soluzioni affermate siano relativamente deboli (Microsoft Editor: solo ortografia; la pagina del progetto LanguageTool non mostra modifiche recenti alle regole per il rumeno); si tratta di dichiarazioni pubbliche, non di un test comparativo.
- **Dove perde:** ERATA ha circa 270 oggetti-regola specifici delle lingue, distribuiti su 27 lingue, più 12 regole comuni e 2 controlli di stile (conteggio approssimativo di oggetti, non verificato), contro le migliaia di regole per lingua principale di LanguageTool; la maggior parte delle lingue aggiunte dalla 0.4.0 ha tra 5 e 15 regole e si affida soprattutto all’ortografia del dizionario. Non esiste alcuna misura di precisione/recall su un corpus indipendente: i set di valutazione sono stati scritti dall’autore.

## Limiti noti
- Molte meno regole grammaticali dei correttori affermati; nessun livello statistico per gli errori con parole esistenti.
- Vengono controllati solo i primi 80.000 caratteri del testo di un campo; il resto non viene controllato.
- Niente Google Docs (editor su canvas), niente mobile, nessuna integrazione desktop o con i programmi di videoscrittura.
- I test automatici girano solo su Chromium. Firefox supera `web-ext lint` ma qui non è stato eseguito in un browser. Safari non è testato.
- Tataro di Crimea, ruteno e romaní hanno solo liste di parole parziali: l’ortografia è disattivata per impostazione predefinita e, se attivata, produce più falsi allarmi. Gli altri dizionari differiscono per età e qualità (alcuni risalgono al 2017–2019).
- I dizionari GPL inclusi sono distribuiti con le proprie licenze, non Apache-2.0. Il pacchetto è di circa 37 MB compresso (circa 150 MB scompattato) perché contiene 30 dizionari.
- Le traduzioni dell’interfaccia e dei documenti sono traduzioni automatiche non riviste, e i set di valutazione sono stati scritti dall’autore: non sono un riferimento indipendente.
- Nessun audit di accessibilità indipendente.
- Il progetto è nuovo (prime versioni del 18 novembre 2026): non ha ancora utenti né storia alle spalle.

## Sviluppo
Richiede Node.js >= 24.
```bash
npm i            # installa le dipendenze
npm run dicts    # copia i dizionari Hunspell in dict/
npm test         # test unitari
npm run build    # produce dist/chrome, dist/firefox, dist/safari
```
`npm run pack` crea in più archivi `.zip`.

## Dizionari inclusi e GPL

I dizionari sono dati di terze parti con licenze proprie (non Apache-2.0); diversi sono solo GPL. Se ridistribuisci il pacchetto devi rispettare tali licenze. Spiegazione completa e di riferimento (in inglese): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licenza
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Vedi [LICENSE](LICENSE). I dizionari inclusi mantengono le proprie licenze ([dict/LICENSES.md](dict/LICENSES.md)).

## Sostegno
Se ERATA ti è utile, puoi sostenerne lo sviluppo: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Qualità e sicurezza

Segnalazione delle vulnerabilità: [SECURITY.md](SECURITY.md). Aggiornamento delle dipendenze: Dependabot. Note sullo stato dei test (in inglese): [README.md](README.md#quality-and-security).
