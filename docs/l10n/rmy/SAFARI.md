# ERATA pe Safari (bi testosko)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · **Romani** · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Versia: 0.5.2 · Agorutni aktualizacia: 26 dekemvri 2026

**Avertizmento:** o build vaš Safari či sas testime katar o autor. Trebul les macOS thaj Xcode.

## Build
1. Keren o build la extensiako: `npm ci && npm run dicts && npm run build`. O rezultato si ande `dist/safari`.
2. Konvertisaren les ande jekh projekto Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Putren o generime projekto Xcode thaj alosaren jekh team vaš semnatura (jekh konto Apple Developer vaš distribucia; „Sign to Run Locally” vaš personalo utilizipe).
4. Startisaren e aplikacia, pala kodo putren Safari → Settings → Extensions (Setari → Extensii), aktivisaren ERATA thaj den akceso ke web-sajtura.
5. Vaš developmento: Safari → Develop → „Allow Unsigned Extensions” (te mukhen bisemnome extensii).

## Šajutne limiti
- E skurtături pe tastatura (`commands`) šaj aven ignorisarde; utilizisaren o popup ande lengo than.
- `optional_permissions` vaš e lokalo rescriere (localhost) šaj te na aven ažutime.
- O service worker vaj e pagina ando background šaj aven aterdjarde maj agresivo; e lavustika si ladavde pale kana trebul.
- Naj verifikuime: e sublinieri ando `contenteditable` thaj o import le lavustikengo (IndexedDB).
