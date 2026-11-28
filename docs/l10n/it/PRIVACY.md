# ERATA — Privacy

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · **Italiano** · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versione: 0.5.0 · Ultimo aggiornamento: 28 novembre 2026

**Il tuo testo non lascia mai il tuo dispositivo.** ERATA non ha server, account, telemetria né analisi d'uso.

## Che cosa fa l'estensione con il tuo testo
- Tutti i controlli (ortografia, grammatica, punteggiatura, tipografia, rilevamento della lingua) vengono eseguiti **in locale**, all'interno dell'estensione.
- I dizionari di tutte le lingue supportate sono file distribuiti all'interno dell'estensione. Vengono caricati dal pacchetto dell'estensione al primo utilizzo di una lingua; non viene scaricato nulla.
- L'estensione non richiede **alcun permesso di rete**. Una verifica del registro di rete in Chromium non ha rilevato alcuna richiesta esterna da parte dell'estensione.

## L'unica eccezione, facoltativa
- La «riformulazione con un modello locale» è **disattivata per impostazione predefinita**. Se la attivi, una frase scelta da te può essere inviata a un endpoint su `localhost` / `127.0.0.1` che configuri tu stesso. Il permesso viene richiesto solo quando attivi la funzione e nessun altro host è consentito.

## Che cosa viene memorizzato, e dove
- Le impostazioni, il dizionario personale, le regole personalizzate e gli eventuali dizionari importati sono conservati nello `storage.local` del browser e in IndexedDB, soltanto su questo dispositivo.
- Nulla viene sincronizzato con un account e nulla viene condiviso con l'autore.

## Campi che non vengono mai controllati
- I campi per password, e-mail e carte di pagamento, e qualsiasi campo contrassegnato con `data-erata="off"`, vengono ignorati.
- Un campo che è stato anche una sola volta di tipo `password` resta escluso, anche dopo l'uso di un pulsante «mostra password».

## Modifiche tra le versioni
- 0.5.0 (2026-11-28): i dizionari di tutte le 27 lingue sono inclusi nel pacchetto; sono file locali e non aggiungono alcuna raccolta di dati.
- 0.4.0 (2026-11-27): verifica del registro di rete; gestione più rigorosa dei campi password.
- 0.3.0 (2026-11-18): nessuna modifica nel trattamento dei dati.

## Contatti
Domande e segnalazioni: https://github.com/chiuta/ERATA/issues
