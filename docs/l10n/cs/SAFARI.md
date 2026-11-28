# ERATA v prohlížeči Safari (netestováno)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · **Čeština** · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Verze: 0.5.0 · Poslední aktualizace: 28. listopadu 2026

**Upozornění:** sestavení pro Safari autor netestoval. Vyžaduje macOS a Xcode.

## Sestavení
1. Sestavte rozšíření: `npm ci && npm run dicts && npm run build`. Výsledek je v `dist/safari`.
2. Převeďte jej na projekt Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Otevřete vygenerovaný projekt Xcode a zvolte podpisový tým (účet Apple Developer pro distribuci; „Sign to Run Locally“ pro osobní použití).
4. Spusťte aplikaci, poté otevřete Safari → Settings → Extensions (Nastavení → Rozšíření), zapněte ERATA a udělte přístup k webovým stránkám.
5. Pro vývoj: Safari → Develop → „Allow Unsigned Extensions“ (Povolit nepodepsaná rozšíření).

## Možná omezení
- Klávesové zkratky (`commands`) mohou být ignorovány; použijte místo nich vyskakovací okno.
- `optional_permissions` pro lokální přepsání (localhost) nemusí být podporována.
- Service worker nebo stránka na pozadí mohou být zastavovány agresivněji; slovníky se v případě potřeby načtou znovu.
- Neověřeno: podtržení v `contenteditable` a import slovníků (IndexedDB).
