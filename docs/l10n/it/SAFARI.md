# ERATA su Safari (non testato)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · **Italiano** · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Versione: 0.5.0 · Ultimo aggiornamento: 28 novembre 2026

**Avvertenza:** la build per Safari non è stata testata dall'autore. Richiede macOS e Xcode.

## Compilazione
1. Compila l'estensione: `npm ci && npm run dicts && npm run build`. Il risultato si trova in `dist/safari`.
2. Convertilo in un progetto Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Apri il progetto Xcode generato e scegli un team di firma (un account Apple Developer per la distribuzione; «Sign to Run Locally» per uso personale).
4. Avvia l'app, poi apri Safari → Settings → Extensions (Impostazioni → Estensioni), attiva ERATA e concedile l'accesso ai siti web.
5. Per lo sviluppo: Safari → Develop → «Allow Unsigned Extensions» (Consenti estensioni non firmate).

## Possibili limitazioni
- Le scorciatoie da tastiera (`commands`) potrebbero essere ignorate; usa invece il popup.
- Le `optional_permissions` per la riformulazione locale (localhost) potrebbero non essere supportate.
- Il service worker o la pagina in background potrebbero essere arrestati in modo più aggressivo; i dizionari vengono ricaricati quando serve.
- Non verificati: le sottolineature in `contenteditable` e l'importazione dei dizionari (IndexedDB).
