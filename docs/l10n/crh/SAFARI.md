# ERATA Safari'de (sınalmağan)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · **Qırımtatarca** · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Versiya: 0.5.1 · Soñki yañartuv: 28 noyabr 2026

**Tenbi:** Safari içün tizilme müellif tarafından sınalmağan. Oña macOS ve Xcode kerek.

## Tizüv
1. Keñeytmeni tiziñiz: `npm ci && npm run dicts && npm run build`. Netice `dist/safari` içinde olur.
2. Onı Xcode proyektine çeviriñiz:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Yasalğan Xcode proyektini açıñız ve imzalav komandasını saylañız (darqatuv içün Apple Developer hesabı; şahsiy qullanuv içün «Sign to Run Locally»).
4. Qullanımnı çalıştırıñız, soñra Safari → Settings → Extensions (Ayarlar → Keñeytmeler) bölügini açıñız, ERATA'nı yaqıñız ve veb-saytlarğa irişim ruhsetini beriñiz.
5. İşlep çıqaruv içün: Safari → Develop → «Allow Unsigned Extensions» (imzasız keñeytmelerge ruhset bermek).

## Mümkün sıñırlavlar
- Klaviatura qısqartmaları (`commands`) esapqa alınmay bilir; olarnıñ yerine açılğan pencereni (popup) qullanıñız.
- Mahalliy qayta yazuv (localhost) içün `optional_permissions` desteklenmey bilir.
- Service worker ya da arqa plan saifesi daa sert toqtatıla bilir; luğatlar kerek olğanda yañıdan yüklenir.
- Tekşerilmegen: `contenteditable` içindeki astı çizgiler ve luğat importı (IndexedDB).
