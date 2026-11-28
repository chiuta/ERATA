# ERATA u pregledniku Safari (netestirano)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · **Hrvatski** · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Verzija: 0.5.0 · Posljednje ažuriranje: 28. studenoga 2026.

**Upozorenje:** autor nije testirao izdanje za Safari. Potrebni su macOS i Xcode.

## Izgradnja
1. Izgradite proširenje: `npm ci && npm run dicts && npm run build`. Rezultat se nalazi u `dist/safari`.
2. Pretvorite ga u Xcode projekt:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Otvorite generirani Xcode projekt i odaberite tim za potpisivanje (račun Apple Developer za distribuciju; „Sign to Run Locally” za osobnu upotrebu).
4. Pokrenite aplikaciju, zatim otvorite Safari → Settings → Extensions (Postavke → Proširenja), uključite ERATA i odobrite pristup web-mjestima.
5. Za razvoj: Safari → Develop → „Allow Unsigned Extensions” (Dopusti nepotpisana proširenja).

## Moguća ograničenja
- Tipkovni prečaci (`commands`) mogu biti zanemareni; umjesto njih upotrijebite skočni prozor.
- `optional_permissions` za lokalno preoblikovanje (localhost) možda nisu podržana.
- Service worker ili pozadinska stranica mogu se zaustavljati agresivnije; rječnici se po potrebi ponovno učitavaju.
- Nije provjereno: podcrtavanja u `contenteditable` i uvoz rječnika (IndexedDB).
