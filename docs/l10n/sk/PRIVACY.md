# ERATA — Ochrana súkromia

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · **Slovenčina** · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Verzia: 0.5.0 · Posledná aktualizácia: 28. novembra 2026

**Váš text nikdy neopustí vaše zariadenie.** ERATA nemá žiadny server, žiadny účet, žiadnu telemetriu ani analytiku.

## Čo rozšírenie robí s vaším textom
- Všetka kontrola (pravopis, gramatika, interpunkcia, typografia, rozpoznávanie jazyka) prebieha **lokálne**, vo vnútri rozšírenia.
- Slovníky všetkých podporovaných jazykov sú súbory dodávané priamo v rozšírení. Načítajú sa z balíka rozšírenia pri prvom použití jazyka; nič sa nesťahuje.
- Rozšírenie nežiada **žiadne povolenie na prístup k sieti**. Audit sieťového protokolu v prehliadači Chromium nezaznamenal žiadne externé požiadavky rozšírenia.

## Jediná voliteľná výnimka
- Funkcia „Prepísať lokálnym modelom“ je **predvolene vypnutá**. Ak ju zapnete, veta, ktorú si vyberiete, sa môže odoslať na koncový bod na `localhost` / `127.0.0.1`, ktorý si sami nastavíte. O povolenie sa žiada až vtedy, keď funkciu zapnete, a žiadny iný hostiteľ nie je povolený.

## Čo sa ukladá a kde
- Nastavenia, váš osobný slovník, vaše vlastné pravidlá a všetky slovníky, ktoré importujete, sa uchovávajú v `storage.local` prehliadača a v IndexedDB, výlučne na tomto zariadení.
- Nič sa nesynchronizuje s účtom a nič sa nezdieľa s autorom.

## Polia, ktoré sa nikdy nekontrolujú
- Polia pre heslá, e-mailové adresy a platobné karty, ako aj každé pole označené `data-erata="off"`, sa ignorujú.
- Pole, ktoré bolo niekedy typu `password`, zostáva vylúčené aj po prepnutí voľby „zobraziť heslo“.

## Zmeny medzi verziami
- 0.5.0 (2026-11-28): slovníky pre všetkých 27 jazykov sú súčasťou balíka; sú to lokálne súbory a neprinášajú žiadny zber údajov.
- 0.4.0 (2026-11-27): audit sieťového protokolu; prísnejšie zaobchádzanie s poľami pre heslá.
- 0.3.0 (2026-11-18): žiadna zmena v zaobchádzaní s údajmi.

## Kontakt
Otázky a hlásenia: https://github.com/chiuta/ERATA/issues
