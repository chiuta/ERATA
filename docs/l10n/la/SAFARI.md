# ERATA in Safari (non probata)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · **Latina**

Versio: 0.5.0 · Novissime renovatum: die 28 Novembris 2026

**Monitum:** constructio pro Safari ab auctore probata non est. macOS et Xcode requirit.

## Constructio
1. Extensionem construe: `npm ci && npm run dicts && npm run build`. Exitus in `dist/safari` invenitur.
2. Eam in inceptum Xcode converte:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Inceptum Xcode generatum aperi et gregem subscriptionis elige (ratio Apple Developer ad distributionem; „Sign to Run Locally” ad usum privatum).
4. Applicationem curre, deinde Safari → Settings → Extensions (Optiones → Extensiones) aperi, ERATA accende et aditum ad situs interretiales concede.
5. Ad evolutionem: Safari → Develop → „Allow Unsigned Extensions” (Evolutio → „Extensiones non subscriptas permittere”).

## Limitationes possibiles
- Compendia claviaturae (`commands`) fortasse neglegentur; fenestella emergente pro eis utere.
- `optional_permissions` ad rescriptionem localem (localhost) fortasse non sustinentur.
- Service worker vel pagina in recessu operans fortasse acrius sistetur; lexica, cum opus est, denuo onerantur.
- Non comprobata: lineae subductae in `contenteditable` et lexicorum importatio (IndexedDB).
