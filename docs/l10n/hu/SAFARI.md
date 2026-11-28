# ERATA Safarin (nem tesztelt)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · **Magyar** · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Verzió: 0.5.0 · Utolsó frissítés: 2026. november 28.

**Figyelmeztetés:** a Safari-változatot a szerző nem tesztelte. macOS és Xcode szükséges hozzá.

## Összeállítás
1. Állítsa össze a bővítményt: `npm ci && npm run dicts && npm run build`. Az eredmény a `dist/safari` mappában lesz.
2. Alakítsa át Xcode-projektté:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Nyissa meg a létrejött Xcode-projektet, és válasszon aláíró csapatot (terjesztéshez Apple Developer-fiók; személyes használatra „Sign to Run Locally”).
4. Futtassa az alkalmazást, majd nyissa meg a Safari → Settings → Extensions (Beállítások → Bővítmények) panelt, kapcsolja be az ERATA-t, és adjon hozzáférést a webhelyekhez.
5. Fejlesztéshez: Safari → Develop → „Allow Unsigned Extensions” (Fejlesztés → „Aláíratlan bővítmények engedélyezése”).

## Lehetséges korlátozások
- A billentyűparancsokat (`commands`) a Safari figyelmen kívül hagyhatja; használja helyettük a felugró ablakot.
- A helyi átíráshoz (localhost) szükséges `optional_permissions` támogatása hiányozhat.
- A service worker vagy a háttéroldal agresszívebben leállhat; a szótárak szükség esetén újra betöltődnek.
- Nincs ellenőrizve: az aláhúzások `contenteditable` elemekben és a szótárimport (IndexedDB).
