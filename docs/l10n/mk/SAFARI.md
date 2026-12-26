# ERATA на Safari (нетестирано)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · **Македонски** · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Верзија: 0.5.2 · Последно ажурирање: 26 декември 2026

**Предупредување:** верзијата за Safari не е тестирана од авторот. За неа се потребни macOS и Xcode.

## Градење
1. Изградете го додатокот: `npm ci && npm run dicts && npm run build`. Резултатот е во `dist/safari`.
2. Претворете го во проект за Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Отворете го генерираниот проект за Xcode и изберете тим за потпишување (сметка на Apple Developer за дистрибуција; „Sign to Run Locally“ за лична употреба).
4. Стартувајте ја апликацијата, потоа отворете Safari → Settings → Extensions (Поставки → Додатоци), вклучете ја ERATA и дајте пристап до веб-страниците.
5. За развој: Safari → Develop → „Allow Unsigned Extensions“ (дозволи непотпишани додатоци).

## Можни ограничувања
- Кратенките на тастатурата (`commands`) може да бидат занемарени; наместо нив користете го скок-прозорецот.
- `optional_permissions` за локалното преформулирање (localhost) може да не се поддржани.
- Service worker или страницата во заднина може да бидат запирани поагресивно; речниците повторно се вчитуваат кога е потребно.
- Не е проверено: подвлекувањата во `contenteditable` и увозот на речници (IndexedDB).
