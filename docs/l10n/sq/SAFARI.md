# ERATA në Safari (e patestuar)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · **Shqip** · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Versioni: 0.5.2 · Përditësuar së fundi: 26 dhjetor 2026

**Paralajmërim:** versioni për Safari nuk është testuar nga autori. Ai kërkon macOS dhe Xcode.

## Ndërtimi
1. Ndërtoni shtesën: `npm ci && npm run dicts && npm run build`. Rezultati gjendet në `dist/safari`.
2. Shndërrojeni në një projekt Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Hapni projektin e krijuar Xcode dhe zgjidhni një ekip nënshkrimi (një llogari Apple Developer për shpërndarje; „Sign to Run Locally” për përdorim vetjak).
4. Ekzekutoni aplikacionin, pastaj hapni Safari → Settings → Extensions (Cilësimet → Shtesat), aktivizoni ERATA-n dhe jepni qasje në sajte.
5. Për zhvillim: Safari → Develop → „Allow Unsigned Extensions” (Zhvillim → „Lejo shtesat e panënshkruara”).

## Kufizime të mundshme
- Shkurtoret e tastierës (`commands`) mund të shpërfillen; përdorni në vend të tyre dritaren kërcyese.
- `optional_permissions` për rishkrimin lokal (localhost) mund të mos mbështeten.
- Service worker-i ose faqja e sfondit mund të ndalet në mënyrë më agresive; fjalorët ringarkohen kur nevojitet.
- Të paverifikuara: nënvizimet në `contenteditable` dhe importimi i fjalorëve (IndexedDB).
