# ERATA — Ochrana soukromí

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · **Čeština** · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Verze: 0.5.2 · Poslední aktualizace: 26. prosince 2026

**Váš text nikdy neopustí vaše zařízení.** ERATA nemá žádný server, žádný účet, žádnou telemetrii ani analytiku.

## Co rozšíření dělá s vaším textem
- Veškerá kontrola (pravopis, gramatika, interpunkce, typografie, rozpoznávání jazyka) probíhá **lokálně**, uvnitř rozšíření. Text pole, do kterého píšete, se čte na stránkách, kde rozšíření běží, a předává se pouze vlastnímu skriptu rozšíření na pozadí prostřednictvím zasílání zpráv rozšíření prohlížeče; po síti se nikdy neodesílá.
- Slovníky všech podporovaných jazyků jsou soubory dodávané přímo v rozšíření. Načítají se z balíčku rozšíření při prvním použití jazyka; nic se nestahuje.
- Rozšíření při instalaci **nežádá žádné oprávnění k síti ani k hostitelům**; jediné oprávnění schopné používat síť je volitelné, jen pro localhost, popsané níže. Jeho stránky jsou uzamčeny zásadami zabezpečení obsahu, které nepovolují vzdálené skripty, rámce ani data, s výjimkou seznamu verzí z `api.github.com` (viz níže). Automatizovaný audit síťového protokolu v Chromiu nezaznamenal žádný externí požadavek rozšíření a sestavení selže, pokud kód obsahuje jakékoli jiné síťové volání, eval nebo vkládání HTML.
- Oprávnění: `storage` a `activeTab`, plus obsahový skript na každé stránce a v každém rámci (`<all_urls>`); prohlížeče to popisují jako přístup k vašim datům na všech webech. Skript reaguje jen na upravitelná textová pole a jejich text předává vlastnímu procesu rozšíření na pozadí, nikdy webu ani vzdálenému serveru (viz výjimka níže).

## Jediná volitelná výjimka
- Funkce „Přepsat lokálním modelem“ je **ve výchozím stavu vypnutá**. Pokud ji zapnete, může být věta, kterou si vyberete, odeslána na koncový bod na `localhost` / `127.0.0.1`, který si sami nastavíte. O oprávnění se žádá až ve chvíli, kdy funkci zapnete, a žádný jiný hostitel není povolen: přijímají se jen běžné http adresy na `localhost` / `127.0.0.1` bez přihlašovacích údajů v adrese a přesměrování na jakoukoli jinou adresu se odmítá.

## Kontrola verze, kterou spouštíte vy
- Ve vyskakovacím okně je tlačítko „Zkontrolovat novou verzi“. Jen když ho stisknete, rozšíření požádá `api.github.com` o veřejný seznam vydání ERATA (nebo značek, pokud vydání nejsou). GitHub tehdy uvidí vaši IP adresu a obvyklé hlavičky požadavku vašeho prohlížeče; neodesílá se text, nastavení, slovníky ani soubory cookie, nic se nestahuje ani neinstaluje a odpověď se neukládá.

## Co se ukládá a kde
- Nastavení, váš osobní slovník, vaše vlastní pravidla a všechny slovníky, které importujete, se uchovávají v `storage.local` prohlížeče a v IndexedDB, pouze na tomto zařízení.
- Nic se nesynchronizuje s účtem a nic se nesdílí s autorem.

## Pole, která se nikdy nekontrolují
- Pole pro heslo, e-mail, platební kartu, jednorázový kód, adresu a podobná identifikační pole (rozpoznaná podle typu, nápověd automatického vyplňování a názvů z celých slov) i každé pole označené `data-erata="off"` se ignorují.
- Pole, které někdy bylo typu `password`, zůstává vyloučeno i po přepnutí volby „zobrazit heslo“.

## Změny mezi verzemi
- 0.5.2 (2026-12-26): tlačítko „Zkontrolovat novou verzi“ ve vyskakovacím okně; `api.github.com` kontaktuje jen po stisknutí.
- 0.5.0 (2026-11-28): slovníky pro všech 27 jazyků jsou součástí balíčku; jde o lokální soubory, které nepřinášejí žádný sběr dat.
- 0.4.0 (2026-11-27): audit síťového protokolu; přísnější zacházení s poli pro hesla.
- 0.3.0 (2026-11-18): žádná změna v nakládání s daty.

## Kontakt
Dotazy a hlášení: https://github.com/chiuta/ERATA/issues
