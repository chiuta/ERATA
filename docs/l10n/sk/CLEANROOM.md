# ERATA — Metodika clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · **Slovenčina** · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Verzia: 0.5.1 · Posledná aktualizácia: 28. novembra 2026

ERATA je napísaná od nuly. **Neobsahuje a nie je odvodená z** kódu, pravidiel (XML/Java), dát ani textov hlásení programu LanguageTool či akéhokoľvek iného korektora.

## Čo sa urobilo
- **Jadro Hunspell** (`src/core/hunspell.js`) je naša vlastná implementácia formátu `.aff`/`.dic`, napísaná podľa verejného opisu formátu (predpony, prípony, pokračovacie príznaky, skladanie slov, REP, MAP, KEY, TRY, ICONV a ďalšie).
- **Pravidlá** (`src/core/rules/*.js`) boli napísané pôvodne, zo všeobecných znalostí gramatiky, pravopisu a typografie jednotlivých jazykov (normatívne gramatiky a pravopisné príručky), každé ako funkcia v JavaScripte alebo ako naša vlastná tabuľka.
- **Rozpoznávanie jazyka** (`src/core/langid.js`) využíva rozpoznávanie písma a ručne zostavené zoznamy gramatických slov a charakteristických písmen.
- **Návrhy** (vážená Damerauova–Levenštejnova vzdialenosť, varianty s diakritikou, REP, delenie slov) sú naše vlastné algoritmy.
- **Vyhodnocovacie dáta** v `test/eval/` (správne korpusy, označené súbory chýb, úryvky na rozpoznávanie jazyka) vytvoril samotný projekt.

## Čo sa NEUROBILO
- Žiadny súbor z repozitára LanguageTool sa neotvoril, neskopíroval ani nepreložil.
- Nereprodukovali sa žiadne identifikátory pravidiel, znenia hlásení ani súbory príkladov iných projektov.
- Nepoužili sa žiadne n-gramy ani modely z programu LanguageTool či iných korektorov.
- Porovnanie v `docs/COMPARISON.md` sa opiera výlučne o verejné stránky produktov, dokumentáciu a záznamy v obchodoch s rozšíreniami.

## Slovníky sú dáta tretích strán
Slovníky v `dict/` **nie sú** súčasťou kódu clean-room a **nevzťahuje sa** na ne licencia Apache-2.0 projektu ERATA. Sú to nezávislé projekty Hunspell, dodávané ako samostatné dátové súbory pod vlastnými licenciami (GPL, LGPL, MPL, BSD, MIT a ďalšie), a ERATA ich číta vlastným parserom. `dict/LICENSES.md` uvádza pre každý súbor zdroj, verziu, dátum pôvodného vydania a licenciu.

Tri slovníky neexistovali ako hotové projekty Hunspell a **zostavil ich tento projekt z voľných zdrojov**, s uvedením pôvodu: krymská tatárčina (tvary vygenerované voľným analyzátorom Apertium a doplnené z voľných textov), rusínčina a rómčina (zoznamy slov z voľných lexikálnych zdrojov a voľných textov). Každá položka pochádza z citovaného zdroja; žiadne slová neboli vymyslené. Ide o zoznamy slov s čiastočným pokrytím a skripty na ich zostavenie sú v `tools/dict-extra/`.

## Preklady
Rozhranie, README, prezentačná stránka a tieto dokumenty existujú v 27 jazykoch. Okrem ôsmich základných jazykov ide o pôvodné strojové preklady vlastných anglických textov projektu, ktoré zatiaľ neskontrolovali rodení hovoriaci.

## Pravidlá pre príspevky
1. Pravidlo napíšte z vlastných znalostí jazyka, nie podľa iného korektora.
2. Pridajte testy: vety, ktoré má pravidlo označiť, a správne vety, ktoré označiť nesmie, do `test/`.
3. Ak ste použili gramatiku alebo normatívny slovník, uveďte ich v správe commitu.
4. Nový slovník potrebuje jasnú voľnú licenciu a zdokumentovaný zdroj.
