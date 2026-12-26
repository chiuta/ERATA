# ERATA в Safari (не е тествано)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · **Български** · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Версия: 0.5.2 · Последна актуализация: 26 декември 2026 г.

**Внимание:** компилацията за Safari не е тествана от автора. Тя изисква macOS и Xcode.

## Компилиране
1. Компилирайте разширението: `npm ci && npm run dicts && npm run build`. Резултатът е в `dist/safari`.
2. Преобразувайте го в проект на Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Отворете генерирания проект на Xcode и изберете екип за подписване (акаунт в Apple Developer за разпространение; „Sign to Run Locally“ за лична употреба).
4. Стартирайте приложението, след това отворете Safari → Settings → Extensions (Настройки → Разширения), включете ERATA и дайте достъп до уебсайтовете.
5. За разработка: Safari → Develop → „Allow Unsigned Extensions“ (разрешаване на неподписани разширения).

## Възможни ограничения
- Клавишните комбинации (`commands`) може да бъдат пренебрегнати; вместо тях използвайте изскачащия прозорец.
- `optional_permissions` за локалното пренаписване (localhost) може да не се поддържат.
- Service worker или фоновата страница може да бъдат спирани по-агресивно; речниците се зареждат отново при нужда.
- Не е проверено: подчертаванията в `contenteditable` и импортирането на речници (IndexedDB).
