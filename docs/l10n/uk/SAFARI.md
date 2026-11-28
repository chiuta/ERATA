# ERATA у Safari (не протестовано)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · **Українська** · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Версія: 0.5.0 · Останнє оновлення: 28 листопада 2026 р.

**Увага:** автор не тестував збірку для Safari. Для неї потрібні macOS і Xcode.

## Збирання
1. Зберіть розширення: `npm ci && npm run dicts && npm run build`. Результат міститься в `dist/safari`.
2. Перетворіть його на проєкт Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Відкрийте згенерований проєкт Xcode і виберіть команду для підписування (обліковий запис Apple Developer для розповсюдження; «Sign to Run Locally» для особистого користування).
4. Запустіть застосунок, потім відкрийте Safari → Settings → Extensions (Параметри → Розширення), увімкніть ERATA й надайте доступ до вебсайтів.
5. Для розробки: Safari → Develop → «Allow Unsigned Extensions» (дозволити непідписані розширення).

## Можливі обмеження
- Сполучення клавіш (`commands`) можуть ігноруватися; натомість користуйтеся спливним вікном.
- `optional_permissions` для локального переписування (localhost) можуть не підтримуватися.
- Service worker або фонова сторінка можуть зупинятися агресивніше; словники за потреби завантажуються повторно.
- Не перевірено: підкреслення в `contenteditable` та імпорт словників (IndexedDB).
