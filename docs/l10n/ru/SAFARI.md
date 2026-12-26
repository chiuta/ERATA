# ERATA в Safari (не протестировано)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · **Русский** · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Версия: 0.5.2 · Последнее обновление: 26 декабря 2026 г.

**Внимание:** автор не тестировал сборку для Safari. Для неё требуются macOS и Xcode.

## Сборка
1. Соберите расширение: `npm ci && npm run dicts && npm run build`. Результат находится в `dist/safari`.
2. Преобразуйте его в проект Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Откройте созданный проект Xcode и выберите команду для подписи (учётная запись Apple Developer для распространения; «Sign to Run Locally» для личного использования).
4. Запустите приложение, затем откройте Safari → Settings → Extensions (Настройки → Расширения), включите ERATA и предоставьте доступ к веб-сайтам.
5. Для разработки: Safari → Develop → «Allow Unsigned Extensions» (разрешить неподписанные расширения).

## Возможные ограничения
- Сочетания клавиш (`commands`) могут игнорироваться; вместо них пользуйтесь всплывающим окном.
- `optional_permissions` для локального переписывания (localhost) могут не поддерживаться.
- Service worker или фоновая страница могут останавливаться агрессивнее; словари при необходимости загружаются заново.
- Не проверено: подчёркивания в `contenteditable` и импорт словарей (IndexedDB).
