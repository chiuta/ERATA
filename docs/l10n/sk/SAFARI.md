# ERATA v prehliadači Safari (netestované)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · **Slovenčina** · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Verzia: 0.5.0 · Posledná aktualizácia: 28. novembra 2026

**Upozornenie:** zostavenie pre Safari autor netestoval. Vyžaduje macOS a Xcode.

## Zostavenie
1. Zostavte rozšírenie: `npm ci && npm run dicts && npm run build`. Výsledok je v `dist/safari`.
2. Skonvertujte ho na projekt Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Otvorte vygenerovaný projekt Xcode a vyberte podpisový tím (účet Apple Developer na distribúciu; „Sign to Run Locally“ na osobné použitie).
4. Spustite aplikáciu, potom otvorte Safari → Settings → Extensions (Nastavenia → Rozšírenia), zapnite ERATA a udeľte prístup k webovým stránkam.
5. Na vývoj: Safari → Develop → „Allow Unsigned Extensions“ (Povoliť nepodpísané rozšírenia).

## Možné obmedzenia
- Klávesové skratky (`commands`) sa môžu ignorovať; použite namiesto nich vyskakovacie okno.
- `optional_permissions` pre lokálne prepisovanie (localhost) nemusia byť podporované.
- Service worker alebo stránka na pozadí sa môžu zastavovať agresívnejšie; slovníky sa v prípade potreby načítajú znova.
- Neoverené: podčiarknutia v `contenteditable` a import slovníkov (IndexedDB).
