# ERATA у Safari-ју (није тестирано)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · **Српски** · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Верзија: 0.5.0 · Последње ажурирање: 28. новембар 2026.

**Упозорење:** аутор није тестирао издање за Safari. За њега су потребни macOS и Xcode.

## Изградња
1. Изградите проширење: `npm ci && npm run dicts && npm run build`. Резултат се налази у `dist/safari`.
2. Претворите га у Xcode пројекат:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Отворите генерисани Xcode пројекат и изаберите тим за потписивање (Apple Developer налог за дистрибуцију; „Sign to Run Locally“ за личну употребу).
4. Покрените апликацију, затим отворите Safari → Settings → Extensions (Подешавања → Проширења), укључите ERATA и одобрите приступ веб-сајтовима.
5. За развој: Safari → Develop → „Allow Unsigned Extensions“ (дозволи непотписана проширења).

## Могућа ограничења
- Пречице на тастатури (`commands`) могу бити занемарене; уместо њих користите искачући прозор.
- `optional_permissions` за локално преформулисање (localhost) можда нису подржане.
- Service worker или позадинска страница могу бити заустављани агресивније; речници се поново учитавају по потреби.
- Није проверено: подвлаке у `contenteditable` и увоз речника (IndexedDB).
