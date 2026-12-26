# Registro delle modifiche

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · **Italiano** · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Versione: 0.5.2 · Ultimo aggiornamento: 26 dicembre 2026

## 0.5.2 — 2026-12-26
### Aggiunto
- Pulsante **«Cerca una nuova versione»** nel popup, in tutte le 27 lingue dell’interfaccia. Solo quando lo si preme chiede a `api.github.com` l’elenco delle versioni pubblicate e dice se ce n’è una più recente; non scarica né installa nulla. GitHub vede allora il tuo indirizzo IP. La content security policy consente ora anche connessioni a `api.github.com`, e a nessun altro indirizzo esterno; nessun nuovo permesso.

## 0.5.1 — 2026-11-28
### Modificato
- **Audit di sicurezza.** La messaggistica tra lo script della pagina e lo script in background è limitata; una content security policy blocca le pagine dell’estensione (nessuno script, frame o dato remoto); la riformulazione facoltativa con modello locale accetta solo indirizzi http semplici `localhost` / `127.0.0.1`, senza credenziali, e rifiuta i reindirizzamenti; la build è riproducibile e fallisce a ogni altra chiamata di rete, eval o iniezione di HTML; `LICENSE` e `NOTICE` sono inclusi nel pacchetto; le azioni CI sono fissate agli SHA dei commit.
- **Licenze dei dizionari.** Per ogni dizionario sono forniti gli avvisi di licenza; il bulgaro è ora ridistribuito con GPL-2.0 (la revisione originale fissata contiene solo quel testo; la tripla licenza è attestata solo dai metadati npm) ed entra nell’elenco «solo GPL»; per il croato il README segnala che la versione della LGPL non è specificata a monte.

### Corretto
- **Documentazione, traduzioni e sito:** comando di installazione per Safari (`dist/safari`), affermazioni obsolete o non verificate nei confronti, dimensioni e versioni, una riga sui requisiti, correzioni di alfabeti misti e di terminologia nell’interfaccia e nei README, un testo sulla privacy conforme ai permessi reali, meta tag del sito, layout da destra a sinistra e overflow su schermi piccoli.
- Correzioni varie dagli audit del motore e dell’estensione.

## 0.5.0 — 2026-11-28
### Aggiunto
- **27 lingue**: l'esperanto e il latino si aggiungono alle 25 della 0.4.0 (interfaccia, README, pagina di presentazione, pacchetti di regole, dizionari). Le loro traduzioni sono traduzioni automatiche non ancora riviste da madrelingua (confidenza minima: latino, più rue, rmy, crh, yi; moderata: hy, sq).
- **Dizionari Hunspell inclusi per tutte le 27 lingue** (30 file di dizionario: en-GB, pt-PT e il serbo in alfabeto latino sono varianti). Prima erano inclusi solo ro, en, fr, es e pt. Ogni dizionario mantiene la propria licenza, indicata con versione, data originale e SHA-256 in `dict/LICENSES.md` e `dict/meta.json`; diversi sono solo GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) e vengono distribuiti sotto GPL, non MIT.
- **Elenchi di parole parziali** costruiti dal progetto da fonti libere per il tataro di Crimea, il ruteno e il romanì (copertura di circa il 92–94% di un testo dello stesso ambito, 44–67% di un testo tecnico). L'ortografia con essi è **disattivata per impostazione predefinita**; un'opzione la attiva e mostra solo suggerimenti discreti.
- Pacchetti di regole propri per tutte le 27 lingue (circa 270 oggetti di regola specifici per lingua, più 12 regole condivise e 2 controlli di stile); i pacchetti di tedesco e italiano sono passati da una manciata di regole a 13 e 11. Registro generato da `npm run rules`.
- **Importazione di dizionari da uno ZIP** (`.zip`, `.oxt`, `.xpi`) che contenga esattamente un `.aff` e un `.dic`, oltre alla coppia di file; letto da un lettore ZIP minimo integrato, nulla viene scritto su disco.
- Rilevamento della lingua esteso a tutte le 27 lingue, con un insieme di valutazione di frammenti brevi.
- Documentazione aggiornata: tabella del README generata da `dict/meta.json`, `docs/COMPARISON.md` aggiornato, barre delle lingue su ogni documento tradotto (`node scripts/doc-bars.mjs`).

### Modificato
- I dizionari vengono caricati in modo differito, al primo uso di una lingua, e al massimo quattro restano in memoria (LRU, con una protezione per quelli usati di recente e un limite rigido), così un documento in più lingue non li ricarica a ogni paragrafo. Il pacchetto è passato da circa 3 MB a circa 37 MB compresso.
- Motore Hunspell: le voci omonime mantengono i propri flag, combinazioni di prefisso più suffisso, circonfissi, composti in tempo polinomiale, maiuscole greche senza tonos, suffissi con apostrofo delle lingue turciche, macron facoltativi in latino, grafie yiddish equivalenti.

### Corretto
- Una regola di lingua che propone una sostituzione per lo stesso intervallo ha ora la precedenza sull'allarme ortografico generico; una modifica solo di maiuscole/minuscole non viene più offerta come correzione sicura (mai in tedesco, dove le maiuscole distinguono i sostantivi).
- L'ortografia controlla solo le parole scritte in un alfabeto della lingua del paragrafo; i composti con trattino segnalano solo le parti sconosciute.
- Regole: falsi positivi e falsi negativi corretti in diverse regole condivise e in quelle di tedesco e italiano.

### Lacune note
- Tutte le traduzioni dell'interfaccia e dei documenti sono traduzioni automatiche non riviste; prevale il testo inglese.
- Gli insiemi di valutazione sono scritti dall'autore; non esiste un benchmark indipendente. I pacchetti di regole sono piccoli nella maggior parte delle lingue.
- Firefox è analizzato con lint, non eseguito; Safari non è testato. Gli elenchi di parole parziali producono più falsi allarmi quando sono attivati.

## 0.4.1 — 2026-11-28
### Corretto
- Le sottolineature e la scheda al passaggio del mouse risultavano spostate del padding del campo negli elementi `<input>` su Chrome 159, che riporta la content box (e non la padding box) tramite `clientLeft`/`clientWidth` per i campi di input. La box del campo viene ora ricavata in un modo che funziona con entrambi i comportamenti. Scoperto eseguendo l'audit di Chromium su un browser più recente in CI.
- Suite di test: l'anti-aliasing subpixel (LCD) del testo lasciava frange rossastre che i controlli sui pixel contavano come sottolineature sul runner CI; l'audit ora lo disattiva ed è di nuovo bloccante in CI. Gli screenshot dei fallimenti e le diagnostiche di geometria vengono conservati.

## 0.4.0 — 2026-11-27
### Aggiunto
- Interfaccia, README e pagina di presentazione in **25 lingue**: le 8 principali più le lingue delle minoranze nazionali della Romania (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Le 17 nuove sono traduzioni automatiche non ancora riviste da madrelingua (confidenza minima: rue, rmy, crh, yi; moderata: hy, sq). Metadati dello store (`_locales`) solo per le impostazioni locali accettate dagli store dei browser. Lo yiddish è impaginato da destra a sinistra.
- Accesso da tastiera: `Alt+Shift+Space` apre i suggerimenti al cursore, `Alt+Shift+M` apre il menu del campo; trappola del focus, Esc, ripristino del focus, etichette ARIA localizzate.
- `npm run eval`: precisione/richiamo/F1 per lingua e per regola su un insieme etichettato scritto dall'autore (non indipendente), falsi allarmi ogni 1000 parole su corpora corretti scritti dall'autore, tasso di rilevamento della lingua.
- La pagina di presentazione è ora assemblata da `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); le stringhe dell'interfaccia si trovano in `extension/i18n/*.js`.

### Corretto (secondo audit avversariale)
- Motore: tempo quadratico su input da 1 MB (suddivisione in frasi, osservazione delle parole vicine, RO_SA): da oltre 120 s a meno di 4 s; budget di tempo rigido.
- Hunspell: ciclo infinito su `REP ^`/`$`, composti esponenziali, suggerimenti francesi lenti (~1,2 s a ~0,2 s); i dizionari malformati/con BOM/CRLF/UTF-16/con codifica obsoleta si caricano con avvisi invece di sollevare un'eccezione.
- Regole: falsi positivi/negativi in EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; i nomi propri e le citazioni straniere non generano più allarmi ortografici; tre casi di `fixAll` non idempotenti.
- Rilevamento della lingua su frammenti brevi (3–50 parole): dal 76,9% al 97,5% sull'insieme dell'autore.
- Cache: collisioni di firme, risultati obsoleti dopo l'invalidazione, avvelenamento da parte di un dizionario difettoso; opzioni sanificate; regole utente non sicure (ReDoS) rifiutate nel motore e nell'estensione, con un messaggio localizzato.
- Estensione: interfaccia invisibile sotto `<dialog>` modale/popover/schermo intero (ora nel livello superiore); sottolineature assenti con una CSP rigorosa; geometria errata con trasformazioni CSS, zoom, testo verticale, RTL e contenitori scorrevoli ritagliati; composizione IME, annullamento nativo e selezione protetti; service worker dormiente/orfano gestito (nuovo tentativo, badge «connessione persa»).
- Privacy: un campo password passato a testo («mostra password») resta escluso; il rilevamento dei campi sensibili usa `type`/`autocomplete`/`inputmode` invece di un'ampia espressione regolare sul nome; il registro di rete mostra 0 richieste esterne dell'estensione.
- Accessibilità: tavolozza di contrasto AA, correzioni della modalità colori forzati, stato «Controllo in corso…».

### Lacune note
- I messaggi del motore (spiegazioni delle regole) sono localizzati solo nella lingua controllata/inglese, non nelle 25 lingue dell'interfaccia.
- Gli insiemi di valutazione sono scritti dall'autore; non esiste un benchmark indipendente. Nessun controllo ortografico per l'ungherese o per altre lingue minoritarie: tradurre l'interfaccia non aggiunge alcun dizionario.
- Firefox è analizzato con lint, non eseguito; Safari non è testato. Un contenteditable ruotato non ha sottolineature; gli iframe minuscoli ritagliano la scheda.

## 0.3.0 — 2026-11-18
- Audit avversariale del motore, delle regole e dell'estensione.
- Aggiunto `docs/COMPARISON.md`: un confronto avversariale e corredato di fonti con le alternative (i fatti non verificati sono contrassegnati).
- Interfaccia disponibile in 8 lingue: ro, en, fr, it, es, pt, de, hu.
- Documentazione in 8 lingue (README.md più README.ro/fr/it/es/pt/de/hu.md); il README indica ora con esattezza che ro, en, fr, es e pt hanno pacchetti di regole dedicati e de e it minimi.
- Ungherese: solo interfaccia, per ora senza controllo ortografico né regole (dichiarato apertamente nella documentazione).
- Aggiunta una pagina di presentazione.
- Riga della licenza aggiornata in «Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)».

### Corretto
- Motore: tokenizzatore quadratico su sequenze lunghe (4,7 s -> 47 ms), backtracking catastrofico in SENTENCE_CAPITAL e RO_VIRGULA_DAR, risoluzione delle sovrapposizioni in O(n^2), limite di corrispondenze per paragrafo, ricerca binaria negli intervalli protetti.
- Motore: la cache dei risultati è ora indicizzata sull'intero dizionario personale.
- Estensione: le impostazioni salvate corrotte vengono sanificate; le regole regex utente non sicure/ReDoS vengono rifiutate; l'importazione dei dizionari tollera codifiche sconosciute (cp1250, ecc.).
- Interfaccia: aggiunti italiano, portoghese, tedesco e ungherese (8 lingue), nome/descrizione dell'estensione localizzati (_locales).
- Lacune note: navigazione solo da tastiera della scheda/del pannello, IME, riposizionamento in aree scorrevoli annidate, alcune stringhe aria non ancora localizzate; l'ungherese non ha ancora il controllo ortografico.

## 0.2.0 — 2026-11-18
- ro: 11 nuove regole (clitici, iar/i-ar, ia/ea, a/ai/am, niciun, «nu X, ci Y», vocativo, composti).
- pt: regole; de e it: pacchetti di regole (dizionario importato dall'utente).
- Target di build per Safari (non testato) e workflow macOS.

## 0.1.0 — 2026-11-18
- Motore clean-room: parser Hunspell proprio, suggerimenti, rilevamento della lingua per paragrafo.
- Lingue: ro, en (US/GB), fr, es, pt (ortografia); regole dedicate per ro, en, fr, es.
- Ripristino dei segni diacritici (ro/fr/es/pt) e «Correggi tutto».
- Estensione MV3: textarea, input, contenteditable; popup, impostazioni, Studio di testo.
- Dizionario personale, regole proprie (regex), importazione di dizionari Hunspell, riformulazione locale facoltativa.
