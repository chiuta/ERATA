# ERATA — Ochrana soukromí

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · **Čeština** · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Verze: 0.5.0 · Poslední aktualizace: 28. listopadu 2026

**Váš text nikdy neopustí vaše zařízení.** ERATA nemá žádný server, žádný účet, žádnou telemetrii ani analytiku.

## Co rozšíření dělá s vaším textem
- Veškerá kontrola (pravopis, gramatika, interpunkce, typografie, rozpoznávání jazyka) probíhá **lokálně**, uvnitř rozšíření.
- Slovníky všech podporovaných jazyků jsou soubory dodávané přímo v rozšíření. Načítají se z balíčku rozšíření při prvním použití jazyka; nic se nestahuje.
- Rozšíření nežádá o **žádné síťové oprávnění**. Audit síťového protokolu v prohlížeči Chromium nezaznamenal žádné externí požadavky rozšíření.

## Jediná volitelná výjimka
- Funkce „Přepsat lokálním modelem“ je **ve výchozím stavu vypnutá**. Pokud ji zapnete, může být věta, kterou si vyberete, odeslána na koncový bod na `localhost` / `127.0.0.1`, který si sami nastavíte. O oprávnění se žádá až ve chvíli, kdy funkci zapnete, a žádný jiný hostitel není povolen.

## Co se ukládá a kde
- Nastavení, váš osobní slovník, vaše vlastní pravidla a všechny slovníky, které importujete, se uchovávají v `storage.local` prohlížeče a v IndexedDB, pouze na tomto zařízení.
- Nic se nesynchronizuje s účtem a nic se nesdílí s autorem.

## Pole, která se nikdy nekontrolují
- Pole pro hesla, e-maily a platební karty a každé pole označené `data-erata="off"` se ignorují.
- Pole, které někdy bylo typu `password`, zůstává vyloučeno i po přepnutí volby „zobrazit heslo“.

## Změny mezi verzemi
- 0.5.0 (2026-11-28): slovníky pro všech 27 jazyků jsou součástí balíčku; jde o lokální soubory, které nepřinášejí žádný sběr dat.
- 0.4.0 (2026-11-27): audit síťového protokolu; přísnější zacházení s poli pro hesla.
- 0.3.0 (2026-11-18): žádná změna v nakládání s daty.

## Kontakt
Dotazy a hlášení: https://github.com/chiuta/ERATA/issues
