# ERATA unter Safari (ungetestet)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · **Deutsch** · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Version: 0.5.1 · Zuletzt aktualisiert: 28. November 2026

**Warnung:** Der Safari-Build wurde vom Autor nicht getestet. Er erfordert macOS und Xcode.

## Erstellen
1. Erstellen Sie die Erweiterung: `npm ci && npm run dicts && npm run build`. Das Ergebnis liegt in `dist/safari`.
2. Wandeln Sie es in ein Xcode-Projekt um:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Öffnen Sie das erzeugte Xcode-Projekt und wählen Sie ein Signierteam (ein Apple-Developer-Konto für die Verteilung; „Sign to Run Locally“ für den persönlichen Gebrauch).
4. Starten Sie die App, öffnen Sie dann Safari → Settings → Extensions (Einstellungen → Erweiterungen), aktivieren Sie ERATA und gewähren Sie den Zugriff auf Websites.
5. Für die Entwicklung: Safari → Develop → „Allow Unsigned Extensions“ (Entwickler → „Nicht signierte Erweiterungen erlauben“).

## Mögliche Einschränkungen
- Tastenkürzel (`commands`) werden möglicherweise ignoriert; verwenden Sie stattdessen das Popup.
- `optional_permissions` für das lokale Umformulieren (localhost) werden möglicherweise nicht unterstützt.
- Der Service Worker oder die Hintergrundseite wird möglicherweise aggressiver beendet; die Wörterbücher werden bei Bedarf neu geladen.
- Nicht überprüft: Unterstreichungen in `contenteditable` und der Wörterbuchimport (IndexedDB).
