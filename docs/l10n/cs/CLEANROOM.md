# ERATA — Metodika clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · **Čeština** · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Verze: 0.5.1 · Poslední aktualizace: 28. listopadu 2026

ERATA je napsána od základu. **Neobsahuje a není odvozena z** kódu, pravidel (XML/Java), dat ani textů hlášení nástroje LanguageTool či jakéhokoli jiného korektoru.

## Co bylo provedeno
- **Modul Hunspell** (`src/core/hunspell.js`) je naše vlastní implementace formátu `.aff`/`.dic`, napsaná podle veřejného popisu formátu (předpony, přípony, pokračovací příznaky, skládání slov, REP, MAP, KEY, TRY, ICONV a další).
- **Pravidla** (`src/core/rules/*.js`) byla napsána původně, z obecných znalostí gramatiky, pravopisu a typografie jednotlivých jazyků (normativní mluvnice a pravopisné příručky), každé jako funkce v JavaScriptu nebo jako naše vlastní tabulka.
- **Rozpoznávání jazyka** (`src/core/langid.js`) využívá rozpoznávání písma a ručně sestavené seznamy gramatických slov a charakteristických písmen.
- **Návrhy** (vážená Damerauova–Levenštejnova vzdálenost, varianty s diakritikou, REP, dělení slov) jsou naše vlastní algoritmy.
- **Vyhodnocovací data** v `test/eval/` (správné korpusy, označené sady chyb, úryvky pro rozpoznávání jazyka) vytvořil sám projekt.

## Co provedeno NEBYLO
- Žádný soubor z repozitáře LanguageTool nebyl otevřen, zkopírován ani přeložen.
- Nebyly převzaty žádné identifikátory pravidel, formulace hlášení ani sady příkladů jiných projektů.
- Nebyly použity žádné n-gramy ani modely z nástroje LanguageTool či jiných korektorů.
- Srovnání v `docs/COMPARISON.md` vychází pouze z veřejných stránek produktů, dokumentace a záznamů v obchodech s rozšířeními.

## Slovníky jsou data třetích stran
Slovníky v `dict/` **nejsou** součástí kódu clean-room a **nevztahuje se** na ně licence Apache-2.0 projektu ERATA. Jde o nezávislé projekty Hunspell, dodávané jako samostatné datové soubory pod vlastními licencemi (GPL, LGPL, MPL, BSD, MIT a další), a ERATA je čte vlastním parserem. `dict/LICENSES.md` uvádí u každého souboru zdroj, verzi, datum původního vydání a licenci.

Tři slovníky neexistovaly jako hotové projekty Hunspell a **sestavil je tento projekt ze svobodných zdrojů**, s uvedením původu: krymská tatarština (tvary vygenerované svobodným analyzátorem Apertium a doplněné ze svobodných textů), rusínština a romština (seznamy slov ze svobodných lexikálních zdrojů a svobodných textů). Každá položka pochází z citovaného zdroje; žádná slova nebyla vymyšlena. Jde o seznamy slov s částečným pokrytím a skripty pro jejich sestavení jsou v `tools/dict-extra/`.

## Překlady
Rozhraní, README, prezentační stránka a tyto dokumenty existují ve 27 jazycích. S výjimkou osmi základních jazyků jde o původní strojové překlady vlastních anglických textů projektu, které dosud nezkontrolovali rodilí mluvčí.

## Pravidla pro příspěvky
1. Pravidlo napište z vlastní znalosti jazyka, ne podle jiného korektoru.
2. Přidejte testy: věty, které má pravidlo označit, a správné věty, které označit nesmí, do `test/`.
3. Pokud jste použili mluvnici nebo normativní slovník, uveďte je ve zprávě commitu.
4. Nový slovník potřebuje jasnou svobodnou licenci a zdokumentovaný zdroj.
