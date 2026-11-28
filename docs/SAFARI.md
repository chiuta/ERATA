# ERATA on Safari (untested)

**English** · [Română](l10n/ro/SAFARI.md) · [Français](l10n/fr/SAFARI.md) · [Italiano](l10n/it/SAFARI.md) · [Español](l10n/es/SAFARI.md) · [Português](l10n/pt/SAFARI.md) · [Deutsch](l10n/de/SAFARI.md) · [Magyar](l10n/hu/SAFARI.md) · [Українська](l10n/uk/SAFARI.md) · [Türkçe](l10n/tr/SAFARI.md) · [Qırımtatarca](l10n/crh/SAFARI.md) · [Русский](l10n/ru/SAFARI.md) · [Српски](l10n/sr/SAFARI.md) · [Slovenčina](l10n/sk/SAFARI.md) · [Български](l10n/bg/SAFARI.md) · [Hrvatski](l10n/hr/SAFARI.md) · [Ελληνικά](l10n/el/SAFARI.md) · [ייִדיש](l10n/yi/SAFARI.md) · [Čeština](l10n/cs/SAFARI.md) · [Polski](l10n/pl/SAFARI.md) · [Հայերեն](l10n/hy/SAFARI.md) · [Русиньскый](l10n/rue/SAFARI.md) · [Shqip](l10n/sq/SAFARI.md) · [Македонски](l10n/mk/SAFARI.md) · [Romani](l10n/rmy/SAFARI.md) · [Esperanto](l10n/eo/SAFARI.md) · [Latina](l10n/la/SAFARI.md)

Version: 0.5.0 · Last updated: 28 November 2026

**Warning:** the Safari build has not been tested by the author. It requires macOS and Xcode.

## Building
1. Build the extension: `npm ci && npm run dicts && npm run build`. The result is in `dist/safari`.
2. Convert it to an Xcode project:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Open the generated Xcode project and choose a signing team (an Apple Developer account for distribution; "Sign to Run Locally" for personal use).
4. Run the app, then open Safari → Settings → Extensions, enable ERATA and grant access to websites.
5. For development: Safari → Develop → "Allow Unsigned Extensions".

## Possible limitations
- Keyboard shortcuts (`commands`) may be ignored; use the popup instead.
- `optional_permissions` for the local rewrite (localhost) may not be supported.
- The service worker or background page may be stopped more aggressively; dictionaries are reloaded when needed.
- Not verified: underlines in `contenteditable` and dictionary import (IndexedDB).
