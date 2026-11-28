# ERATA en Safari (netestita)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · **Esperanto** · [Latina](../la/SAFARI.md)

Versio: 0.5.1 · Laste ĝisdatigita: la 28-an de novembro 2026

**Averto:** la Safari-versio ne estis testita de la aŭtoro. Ĝi postulas macOS kaj Xcode.

## Konstruado
1. Konstruu la etendaĵon: `npm ci && npm run dicts && npm run build`. La rezulto troviĝas en `dist/safari`.
2. Konvertu ĝin al Xcode-projekto:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Malfermu la generitan Xcode-projekton kaj elektu subskriban teamon (konto Apple Developer por distribuado; „Sign to Run Locally” por persona uzo).
4. Lanĉu la aplikaĵon, poste malfermu Safari → Settings → Extensions (Agordoj → Etendaĵoj), ŝaltu ERATA kaj donu aliron al retejoj.
5. Por programado: Safari → Develop → „Allow Unsigned Extensions” (Programado → „Permesi nesubskribitajn etendaĵojn”).

## Eblaj limigoj
- Klavkombinoj (`commands`) eble estos ignorataj; uzu anstataŭe la ŝprucfenestron.
- `optional_permissions` por la loka reverkado (localhost) eble ne estas subtenataj.
- La servila laboristo (service worker) aŭ la fona paĝo eble estos haltigata pli agreseme; la vortaroj estas reŝargataj laŭbezone.
- Ne kontrolite: substrekoj en `contenteditable` kaj importo de vortaroj (IndexedDB).
