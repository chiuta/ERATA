# ERATA — Privacy

**English** · [Română](docs/l10n/ro/PRIVACY.md) · [Français](docs/l10n/fr/PRIVACY.md) · [Italiano](docs/l10n/it/PRIVACY.md) · [Español](docs/l10n/es/PRIVACY.md) · [Português](docs/l10n/pt/PRIVACY.md) · [Deutsch](docs/l10n/de/PRIVACY.md) · [Magyar](docs/l10n/hu/PRIVACY.md) · [Українська](docs/l10n/uk/PRIVACY.md) · [Türkçe](docs/l10n/tr/PRIVACY.md) · [Qırımtatarca](docs/l10n/crh/PRIVACY.md) · [Русский](docs/l10n/ru/PRIVACY.md) · [Српски](docs/l10n/sr/PRIVACY.md) · [Slovenčina](docs/l10n/sk/PRIVACY.md) · [Български](docs/l10n/bg/PRIVACY.md) · [Hrvatski](docs/l10n/hr/PRIVACY.md) · [Ελληνικά](docs/l10n/el/PRIVACY.md) · [ייִדיש](docs/l10n/yi/PRIVACY.md) · [Čeština](docs/l10n/cs/PRIVACY.md) · [Polski](docs/l10n/pl/PRIVACY.md) · [Հայերեն](docs/l10n/hy/PRIVACY.md) · [Русиньскый](docs/l10n/rue/PRIVACY.md) · [Shqip](docs/l10n/sq/PRIVACY.md) · [Македонски](docs/l10n/mk/PRIVACY.md) · [Romani](docs/l10n/rmy/PRIVACY.md) · [Esperanto](docs/l10n/eo/PRIVACY.md) · [Latina](docs/l10n/la/PRIVACY.md)

Version: 0.5.0 · Last updated: 28 November 2026

**Your text never leaves your device.** ERATA has no server, no account, no telemetry and no analytics.

## What the extension does with your text
- All checking (spelling, grammar, punctuation, typography, language detection) runs **locally**, inside the extension.
- The dictionaries for all supported languages are files shipped inside the extension. They are loaded from the extension package when a language is first used; nothing is downloaded.
- The extension requests **no network permission**. A network-log audit in Chromium recorded no external requests from the extension.

## The one optional exception
- "Rewrite with a local model" is **off by default**. If you turn it on, a sentence you choose can be sent to an endpoint on `localhost` / `127.0.0.1` that you configure yourself. The permission is requested only when you enable the feature, and no other host is allowed.

## What is stored, and where
- Settings, your personal dictionary, your own rules and any dictionaries you import are kept in the browser's `storage.local` and IndexedDB, on this device only.
- Nothing is synchronised to an account and nothing is shared with the author.

## Fields that are never checked
- Password, e-mail and payment-card fields, and any field marked `data-erata="off"`, are ignored.
- A field that was ever of type `password` stays excluded, even after a "show password" toggle.

## Changes between versions
- 0.5.0 (2026-11-28): dictionaries for all 27 languages are bundled; they are local files and add no data collection.
- 0.4.0 (2026-11-27): network-log audit; stricter handling of password fields.
- 0.3.0 (2026-11-18): no change in data handling.

## Contact
Questions and reports: https://github.com/chiuta/ERATA/issues
