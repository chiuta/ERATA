# ERATA — Ochrana súkromia

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · **Slovenčina** · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Verzia: 0.5.2 · Posledná aktualizácia: 26. decembra 2026

**Váš text nikdy neopustí vaše zariadenie.** ERATA nemá žiadny server, žiadny účet, žiadnu telemetriu ani analytiku.

## Čo rozšírenie robí s vaším textom
- Všetka kontrola (pravopis, gramatika, interpunkcia, typografia, rozpoznávanie jazyka) prebieha **lokálne**, vo vnútri rozšírenia. Text poľa, do ktorého píšete, sa číta na stránkach, kde rozšírenie beží, a odovzdáva sa iba vlastnému skriptu rozšírenia na pozadí prostredníctvom správ rozšírení prehliadača; po sieti sa nikdy neodosiela.
- Slovníky všetkých podporovaných jazykov sú súbory dodávané priamo v rozšírení. Načítajú sa z balíka rozšírenia pri prvom použití jazyka; nič sa nesťahuje.
- Rozšírenie pri inštalácii **nežiada žiadne povolenie na sieť ani na hostiteľa**; jediné povolenie schopné používať sieť je voliteľné, len pre localhost, opísané nižšie. Jeho stránky sú uzamknuté politikou zabezpečenia obsahu, ktorá nepovoľuje vzdialené skripty, rámce ani dáta, okrem zoznamu verzií z `api.github.com` (pozri nižšie). Automatizovaný audit sieťového denníka v Chromiu nezaznamenal žiadnu externú požiadavku rozšírenia a zostavenie zlyhá, ak kód obsahuje akékoľvek iné sieťové volanie, eval alebo vkladanie HTML.
- Povolenia: `storage` a `activeTab`, plus obsahový skript na každej stránke a v každom ráme (`<all_urls>`); prehliadače to opisujú ako prístup k vašim údajom na všetkých webových stránkach. Skript reaguje len na upraviteľné textové polia a ich text odovzdáva vlastnému procesu rozšírenia na pozadí, nikdy webovej stránke ani vzdialenému serveru (pozri výnimku nižšie).

## Jediná voliteľná výnimka
- Funkcia „Prepísať lokálnym modelom“ je **predvolene vypnutá**. Ak ju zapnete, veta, ktorú si vyberiete, sa môže odoslať na koncový bod na `localhost` / `127.0.0.1`, ktorý si sami nastavíte. O povolenie sa žiada až vtedy, keď funkciu zapnete, a žiadny iný hostiteľ nie je povolený: prijímajú sa len obyčajné http adresy na `localhost` / `127.0.0.1` bez prihlasovacích údajov v adrese a presmerovanie na akúkoľvek inú adresu sa odmieta.

## Kontrola verzie, ktorú spúšťate vy
- Vo vyskakovacom okne je tlačidlo „Skontrolovať novú verziu“. Len keď ho stlačíte, rozšírenie požiada `api.github.com` o verejný zoznam vydaní ERATA (alebo značiek, ak vydania nie sú). GitHub vtedy uvidí vašu IP adresu a bežné hlavičky požiadavky vášho prehliadača; neodosiela sa text, nastavenia, slovníky ani súbory cookie, nič sa nesťahuje ani neinštaluje a odpoveď sa neukladá.

## Čo sa ukladá a kde
- Nastavenia, váš osobný slovník, vaše vlastné pravidlá a všetky slovníky, ktoré importujete, sa uchovávajú v `storage.local` prehliadača a v IndexedDB, výlučne na tomto zariadení.
- Nič sa nesynchronizuje s účtom a nič sa nezdieľa s autorom.

## Polia, ktoré sa nikdy nekontrolujú
- Polia pre heslo, e-mail, platobnú kartu, jednorazový kód, adresu a podobné identifikačné polia (rozpoznané podľa typu, nápovedí automatického dopĺňania a názvov z celých slov), ako aj každé pole označené `data-erata="off"`, sa ignorujú.
- Pole, ktoré bolo niekedy typu `password`, zostáva vylúčené aj po prepnutí voľby „zobraziť heslo“.

## Zmeny medzi verziami
- 0.5.2 (2026-12-26): tlačidlo „Skontrolovať novú verziu“ vo vyskakovacom okne; `api.github.com` kontaktuje len po stlačení.
- 0.5.0 (2026-11-28): slovníky pre všetkých 27 jazykov sú súčasťou balíka; sú to lokálne súbory a neprinášajú žiadny zber údajov.
- 0.4.0 (2026-11-27): audit sieťového protokolu; prísnejšie zaobchádzanie s poľami pre heslá.
- 0.3.0 (2026-11-18): žiadna zmena v zaobchádzaní s údajmi.

## Kontakt
Otázky a hlásenia: https://github.com/chiuta/ERATA/issues
