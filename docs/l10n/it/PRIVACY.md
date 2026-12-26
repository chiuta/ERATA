# ERATA — Privacy

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · **Italiano** · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versione: 0.5.2 · Ultimo aggiornamento: 26 dicembre 2026

**Il tuo testo non lascia mai il tuo dispositivo.** ERATA non ha server, account, telemetria né analisi d'uso.

## Che cosa fa l'estensione con il tuo testo
- Tutti i controlli (ortografia, grammatica, punteggiatura, tipografia, rilevamento della lingua) vengono eseguiti **in locale**, all'interno dell'estensione. Il testo del campo in cui scrivi viene letto nelle pagine in cui l’estensione è attiva e viene passato solo allo script in background dell’estensione tramite la messaggistica delle estensioni del browser; non viene mai inviato in rete.
- I dizionari di tutte le lingue supportate sono file distribuiti all'interno dell'estensione. Vengono caricati dal pacchetto dell'estensione al primo utilizzo di una lingua; non viene scaricato nulla.
- L’estensione non richiede **alcun permesso di rete o di host** all’installazione; l’unico permesso in grado di usare la rete è quello facoltativo, solo per localhost, descritto più sotto. Le sue pagine sono bloccate da una content security policy che non consente script, frame o dati remoti, a parte l’elenco delle versioni di `api.github.com` (vedi sotto). Un audit automatico del registro di rete in Chromium non ha rilevato richieste esterne dell’estensione, e la build fallisce se il codice contiene qualsiasi altra chiamata di rete, eval o iniezione di HTML.
- Autorizzazioni: `storage` e `activeTab`, più uno script di contenuto in ogni pagina e frame (`<all_urls>`); i browser lo descrivono come accesso ai tuoi dati su tutti i siti web. Lo script reagisce solo ai campi di testo modificabili e ne passa il testo al processo in background dell’estensione, mai a un sito web o a un server remoto (vedi l’eccezione più sotto).

## L'unica eccezione, facoltativa
- La «riformulazione con un modello locale» è **disattivata per impostazione predefinita**. Se la attivi, una frase scelta da te può essere inviata a un endpoint su `localhost` / `127.0.0.1` che configuri tu stesso. Il permesso viene richiesto solo quando attivi la funzione e nessun altro host è consentito: sono ammessi solo indirizzi http semplici su `localhost` / `127.0.0.1`, senza credenziali nell’indirizzo, e un reindirizzamento a qualsiasi altro indirizzo viene rifiutato.

## Il controllo della versione, avviato da te
- Il popup ha un pulsante «Cerca una nuova versione». Solo quando lo premi, l’estensione chiede a `api.github.com` l’elenco pubblico delle versioni di ERATA (o dei tag, se non ce ne sono). GitHub vede allora il tuo indirizzo IP e le consuete intestazioni della richiesta del browser; non vengono inviati testo, impostazioni, dizionari né cookie, non si scarica né si installa nulla e la risposta non viene memorizzata.

## Che cosa viene memorizzato, e dove
- Le impostazioni, il dizionario personale, le regole personalizzate e gli eventuali dizionari importati sono conservati nello `storage.local` del browser e in IndexedDB, soltanto su questo dispositivo.
- Nulla viene sincronizzato con un account e nulla viene condiviso con l'autore.

## Campi che non vengono mai controllati
- I campi password, e-mail, carta di pagamento, codice monouso, indirizzo e altri campi di identità simili (riconosciuti dal tipo, dai suggerimenti di completamento automatico e dai nomi a parola intera), oltre a qualsiasi campo contrassegnato `data-erata="off"`, vengono ignorati.
- Un campo che è stato anche una sola volta di tipo `password` resta escluso, anche dopo l'uso di un pulsante «mostra password».

## Modifiche tra le versioni
- 0.5.2 (2026-12-26): pulsante «Cerca una nuova versione» nel popup; contatta `api.github.com` solo quando lo premi.
- 0.5.0 (2026-11-28): i dizionari di tutte le 27 lingue sono inclusi nel pacchetto; sono file locali e non aggiungono alcuna raccolta di dati.
- 0.4.0 (2026-11-27): verifica del registro di rete; gestione più rigorosa dei campi password.
- 0.3.0 (2026-11-18): nessuna modifica nel trattamento dei dati.

## Contatti
Domande e segnalazioni: https://github.com/chiuta/ERATA/issues
