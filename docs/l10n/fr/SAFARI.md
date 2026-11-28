# ERATA sur Safari (non testé)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · **Français** · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Version : 0.5.0 · Dernière mise à jour : 28 novembre 2026

**Avertissement :** la version pour Safari n'a pas été testée par l'auteur. Elle nécessite macOS et Xcode.

## Compilation
1. Compilez l'extension : `npm ci && npm run dicts && npm run build`. Le résultat se trouve dans `dist/safari`.
2. Convertissez-le en projet Xcode :

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Ouvrez le projet Xcode généré et choisissez une équipe de signature (un compte Apple Developer pour la distribution ; « Sign to Run Locally » pour un usage personnel).
4. Lancez l'application, puis ouvrez Safari → Settings → Extensions (Réglages → Extensions), activez ERATA et accordez-lui l'accès aux sites web.
5. Pour le développement : Safari → Develop → « Allow Unsigned Extensions » (Autoriser les extensions non signées).

## Limitations possibles
- Les raccourcis clavier (`commands`) peuvent être ignorés ; utilisez plutôt la fenêtre popup.
- Les `optional_permissions` nécessaires à la reformulation locale (localhost) peuvent ne pas être prises en charge.
- Le service worker ou la page d'arrière-plan peuvent être arrêtés de façon plus agressive ; les dictionnaires sont rechargés au besoin.
- Non vérifiés : les soulignements dans `contenteditable` et l'importation de dictionnaires (IndexedDB).
