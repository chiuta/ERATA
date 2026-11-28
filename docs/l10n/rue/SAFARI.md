# ERATA в Safari (не тестоване)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · **Русиньскый** · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Верзія: 0.5.1 · Остатня актуалізація: 28 новембра 2026

**Увага:** збудовану верзію про Safari автор не тестовав. Потребує macOS і Xcode.

## Будованя
1. Збудуйте додаток: `npm ci && npm run dicts && npm run build`. Выслідок є в `dist/safari`.
2. Конвертуйте го на проєкт Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Отворьте выґенерованый проєкт Xcode і выберте тім про підписованя (конто Apple Developer про дістрібуцію; «Sign to Run Locally» про особне хоснованя).
4. Спустьте аплікацію, потім отворьте Safari → Settings → Extensions (Наставлїня → Додаткы), запните ERATA і дайте доступ до вебсайтів.
5. Про вывой: Safari → Develop → «Allow Unsigned Extensions» (доволити непідписаны додаткы).

## Можны обмеджіня
- Клавішовы скороты (`commands`) можуть быти іґнорованы; хоснуйте намісто них выскакуюче окно.
- `optional_permissions` про локалне переформулованя (localhost) не мусять быти підтримованы.
- Service worker або сторінка на позадю можуть быти заставлёваны аґресівніше; словникы ся загружают знову, кедь треба.
- Не провірене: підчеркованя в `contenteditable` і імпорт словників (IndexedDB).
