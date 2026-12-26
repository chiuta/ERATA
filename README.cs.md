# ERATA — offline korektor pro prohlížeč

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verze: 0.5.2 · Poslední aktualizace: 26. prosince 2026

ERATA je rozšíření prohlížeče, které kontroluje pravopis, gramatiku, interpunkci a typografii **zcela na vašem zařízení**. Žádný účet, žádný server, žádná telemetrie: váš text nikdy neopustí váš počítač. Vznikla metodou clean-room (viz [CLEANROOM.md](CLEANROOM.md)) a je vydána pod licencí Apache-2.0.

## Funkce
- Funguje v polích `textarea`, `input` a `contenteditable`, včetně editorů s formátovaným textem. Podtržení se vykreslují v samostatné vrstvě a **nikdy nemění DOM stránky**.
- **Rozpoznávání jazyka po odstavcích**, takže pasáže v cizím jazyce nevyvolávají falešné poplachy.
- **Hluboká podpora rumunštiny:** ș/ț s čárkou pod písmenem místo cedilly, „să/sa“, „într-un“, „între 5 și 10“, čárky před „dar/însă“, měsíce psané malým písmenem, pleonasmy, klitika a další.
- **Doplňování diakritiky** (ro, fr, es, pt), použité jen tam, kde je oprava jednoznačná.
- Přístupné značky: druhy chyb se liší tvarem čáry (vlnovka, plná, čárkovaná, tečkovaná), nejen barvou.
- Osobní slovník, vlastní pravidla na bázi regulárních výrazů, přepínač pro jednotlivé weby, import a export nastavení, import libovolného slovníku Hunspell.
- Stránka Textové studio, „Opravit vše“, skóre čitelnosti, dvě kontroly stylu (velmi dlouhé věty, blízká opakování).
- Volitelné přepsání pomocí **lokálního** modelu (koncový bod kompatibilní s OpenAI pouze na `localhost`), ve výchozím stavu vypnuté.
- Rozhraní v 27 jazycích: 8 základních (ro, en, fr, it, es, pt, de, hu), jazyky národnostních menšin Rumunska a, novinka 0.5.0, esperanto a latina. Jazyk rozhraní je nezávislý na kontrolovaném jazyce.

Klávesové zkratky: `Alt+Shift+F` opraví vše v aktivním poli, `Alt+Shift+E` zapne či vypne ERATA na aktuálním webu. Klávesnice: Alt+Shift+Mezerník návrhy · Alt+Shift+M nabídka · Esc zavřít.

## Všechny možnosti a funkce
Vše, co lze nastavit nebo použít, na jednom místě.

- **Kategorie kontroly.** Pravopis, gramatiku, interpunkci, typografii a styl lze zapínat a vypínat samostatně.
- **Jazyky.** Automatické rozpoznání po odstavcích, nebo vynucený jazyk pro pole (nabídka pole, Textové studio); výchozí jazyk; varianta angličtiny: US + GB, jen US nebo jen GB.
- **Rozhraní.** 27 jazyků rozhraní, nezávislých na kontrolovaném jazyce; rozložení zprava doleva pro jidiš.
- **Stylové tipy.** Práh „dlouhé věty“ (15–120 slov, výchozí 40) a upozornění na blízká opakování.
- **Osobní slovník a ignorování.** Přidat slovo, ignorovat jedno upozornění, vypnout pravidlo (znovu se zapne v nastavení), vypnout ERATA na webu; hlavní vypínač.
- **Vlastní pravidla.** Vlastní regex pravidla se vzorem, náhradou, zprávou a jazykem; nebezpečné nebo příliš složité vzory se odmítnou.
- **Slovníky.** Stav slovníku každého z 27 jazyků; import slovníku Hunspell (.aff + .dic nebo ZIP/.oxt/.xpi) a pozdější odstranění; volitelný pravopis s částečnými seznamy slov.
- **Opravit vše a diakritika.** „Opravit vše“, obnova diakritiky (ro, fr, es, pt) a stránka Textové studio s tlačítkem kopírování.
- **Místní přepis.** Ve výchozím stavu vypnuto: název modelu a koncový bod jen na localhostu; prohlížeč žádá o povolení.
- **V poli.** Odznak v poli zapnutý či vypnutý; skrytí vestavěné kontroly pravopisu prohlížeče; pole označená `data-erata="off"` se přeskakují.
- **Záloha.** Export a import všech nastavení do souboru JSON.
- **Zkratky.** Alt+Shift+F opravit vše · Alt+Shift+E zap./vyp. na tomto webu · Alt+Shift+mezerník návrhy · Alt+Shift+M nabídka · Esc zavřít.
- **Přístupnost.** Značky se liší tvarem čáry; rozhraní sleduje tmavý motiv, vysoký kontrast, vynucené barvy a omezený pohyb systému; ovladatelné klávesnicí; opravy se oznamují čtečkám obrazovky.

## Podporované jazyky — co v ní skutečně je
Od 0.5.0 má každý z 27 jazyků vestavěný slovník, ale kvalita, stáří a licence se velmi liší. Tabulka se generuje z `dict/meta.json` (zdroj pravdy spolu s `dict/LICENSES.md`); „Pravidla“ počítá objekty-pravidla specifické pro jazyk.

| Jazyk | Pravopis | Verze slovníku | Datum v původním zdroji | Použitá licence | Kvalita | Pravidla |
|---|---|---|---|---|---|---|
| English (en) | vestavěný | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | úplný | 5 |
| Română (ro) | vestavěný | 3.3.10 | 2026-07-27 | MPL-1.1 | úplný | 18 |
| Français (fr) | vestavěný | 7.7 | 2026-07-04 | MPL-2.0 | úplný | 5 |
| Italiano (it) | vestavěný | 5.1.1 | 2022-11-11 | GPL-3.0 | úplný | 11 |
| Español (es) | vestavěný | 2.9 | 2025-02-13 | MPL-1.1 | úplný | 3 |
| Português (pt) | vestavěný | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | úplný | 2 |
| Deutsch (de) | vestavěný | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | úplný | 13 |
| Magyar (hu) | vestavěný | 1.9 | 2025-12-16 | MPL-2.0 | úplný | 12 |
| Українська (uk) | vestavěný | 6.7.5 | 2026-02-25 | MPL-1.1 | úplný | 15 |
| Türkçe (tr) | vestavěný | 1.1.1 | 2023-12-30 | MPL-2.0 | úplný | 13 |
| Qırımtatarca (crh) | vestavěný, ve výchozím stavu vypnutý | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | seznam slov | 6 |
| Русский (ru) | vestavěný | 1.0.9 | 2026-08-19 | MPL-2.0 | úplný | 15 |
| Српски (sr) | vestavěný | 2019-04 | 2019-04-20 | MPL-2.0 | úplný | 13 |
| Slovenčina (sk) | vestavěný | 2.4.8 | 2024-09-13 | MPL-1.1 | úplný | 11 |
| Български (bg) | vestavěný | 4.x | 2018-06-29 | GPL-2.0 | úplný | 14 |
| Hrvatski (hr) | vestavěný | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | úplný | 12 |
| Ελληνικά (el) | vestavěný | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | úplný | 12 |
| ייִדיש (yi) | vestavěný | 9f537e5 | 2017-05-11 | GPL-3.0 | úplný | 6 |
| Čeština (cs) | vestavěný | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | úplný | 13 |
| Polski (pl) | vestavěný | 20260511 | 2026-06-10 | MPL-1.1 | úplný | 11 |
| Հայերեն (hy) | vestavěný | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | úplný | 13 |
| Русиньскый (rue) | vestavěný, ve výchozím stavu vypnutý | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | seznam slov | 6 |
| Shqip (sq) | vestavěný | 1.26.11 | 2026-11-06 | GPL-3.0 | úplný | 9 |
| Македонски (mk) | vestavěný | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | úplný | 10 |
| Romani (rmy) | vestavěný, ve výchozím stavu vypnutý | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | seznam slov | 5 |
| Esperanto (eo) | vestavěný | 2021-04 | 2021-04-11 | GPL-2.0 | úplný | 11 |
| Latina (la) | vestavěný | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | úplný | 5 |

- **Kvalita.** *Úplný* je skutečný slovník Hunspell. *Seznam slov* (crh, rmy, rue) je částečný seznam, který tento projekt sestavil ze svobodných zdrojů: pokrývá asi 92–94 % textu ze stejné oblasti, ale jen 44–67 % technického textu. Pravopis pro tyto tři jazyky je **ve výchozím stavu vypnutý**; pokud jej zapnete v nastavení, zobrazuje jen nenápadné nápovědy, s více falešnými poplachy.
- **Licence.** Slovníky jsou data třetích stran s vlastními licencemi, nikoli Apache-2.0. Několik z nich je jen pod GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) a dodává se pod GPL, beze změn kromě překódování do UTF-8; nabízejí-li autoři více licencí, sloupec ukazuje tu, pod kterou je ERATA šíří. Podrobnosti: [dict/LICENSES.md](dict/LICENSES.md). U hr původní soubor uvádí jen „LGPL/SISSL“, takže verze LGPL (2.1) tam není určena.
- **Pravidla.** Každý jazyk dostává také 12 společných pravidel a 2 kontroly stylu. Čísla počítají objekty-pravidla (mnohé sdružují více vzorů) a o správnosti nic neříkají; nejhlubší je rumunština, zatímco en, es, pt, fr, la a rmy mají jen několik.
- Libovolný jiný slovník Hunspell lze importovat jako dvojici `.aff` + `.dic` nebo jako balíček ZIP/`.oxt`/`.xpi` s jednou dvojicí; detektor jazyka zná jen 27 jazyků výše. V paměti zůstávají nejvýše čtyři slovníky (LRU); zabalený balíček má asi 37 MB.

## Překlady
Rozhraní, tento README a prezentační stránka existují v 27 jazycích. Osm z nich (ro, en, fr, it, es, pt, de, hu) je základními jazyky projektu; sedmnáct přibylo v 0.4.0 a dva (esperanto a latina) v 0.5.0. **Strojový překlad, dosud nezkontrolovaný rodilým mluvčím. Opravy jsou vítány: https://github.com/chiuta/ERATA/issues** Nejnižší důvěra: rusínština, romština, krymská tatarština, jidiš a latina; střední: arménština a albánština. Dokumenty v `docs/l10n/` jsou také strojově přeložené a rozhodující je anglický text. Překlad rozhraní nepřidává kontrolu pravopisu: co se skutečně kontroluje, ukazuje tabulka výše.

## Soukromí
Veškerá kontrola probíhá uvnitř rozšíření. Neexistuje žádný server ERATA, účet, telemetrie ani analytika a rozšíření nežádá o žádné síťové oprávnění. Jedinou výjimkou je volitelné lokální přepsání, ve výchozím stavu vypnuté, které může odeslat jednu větu na koncový bod na `localhost`/`127.0.0.1`, který si zvolíte. Nastavení, osobní slovník a importované slovníky zůstávají v `storage.local` a v IndexedDB na vašem zařízení. Pole pro hesla, e-maily a platební karty a pole označená `data-erata="off"` se ignorují. Kromě toho tlačítko „Zkontrolovat novou verzi“ ve vyskakovacím okně požádá `api.github.com` o seznam vydání, jen když ho stisknete: GitHub tehdy uvidí vaši IP adresu a žádný váš text se neodesílá. Podrobnosti: [PRIVACY.md](PRIVACY.md).

## Instalace
ERATA se zatím sestavuje ze zdrojového kódu.
```bash
npm i && npm run dicts && npm run build
```
- **Požadavky:** prohlížeče založené na Chromiu (Chrome, Edge, Opera) ve verzi 120 nebo novější; Firefox 142 nebo novější; Safari 17 nebo novější (netestováno).
- **Chrome / Edge / Opera:** otevřete `chrome://extensions`, zapněte režim pro vývojáře, zvolte „Načíst nezabalené rozšíření“ a vyberte `dist/chrome`.
- **Firefox:** otevřete `about:debugging`, zvolte „Načíst dočasný doplněk“ a vyberte `dist/firefox/manifest.json`.
- **Safari (přes Xcode, pouze macOS):** `xcrun safari-web-extension-converter dist/safari`, poté sestavte a spusťte vygenerovaný projekt Xcode. Sestavení pro Safari autor **netestoval**; viz [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA neobsahuje a neodvozuje nic z kódu, pravidel (XML/Java), dat ani textů hlášení nástroje LanguageTool či jakéhokoli jiného korektoru. Parser Hunspellu, pravidla, detektor jazyka i algoritmy návrhů byly napsány od základu podle veřejných popisů formátů a obecných znalostí gramatiky a typografie. Přibalené slovníky jsou nezávislé projekty Hunspell s vlastními licencemi ([dict/LICENSES.md](dict/LICENSES.md)). Úplný postup: [CLEANROOM.md](CLEANROOM.md).

## Srovnání s alternativami (stručně a upřímně)
Úplný rozbor se zdroji a výhradami: [docs/COMPARISON.md](docs/COMPARISON.md). Informace o konkurenci byly shromážděny z veřejných stránek dne 2026-11-18; vše, co je tam označeno *unverified* (neověřeno), není potvrzeno.

- **LanguageTool, Grammarly, Microsoft Editor:** mnohem širší pokrytí gramatiky ve velkých jazycích (LanguageTool uvádí počty pravidel v tisících pro angličtinu, francouzštinu, němčinu, španělštinu a portugalštinu), navíc funkce pro srozumitelnost a přepisování, Google Docs a mobilní zařízení. Ve výchozím stavu posílají text do cloudu poskytovatele. ERATA ne.
- **Harper:** rovněž plně lokální a velmi aktivně vyvíjený, ale pouze pro angličtinu.
- **Nativní kontrola pravopisu v prohlížeči:** v základním režimu lokální, jen pravopis, žádná gramatika.
- **Vale a LTeX+:** nástroje pro vývojáře určené pro editory a příkazový řádek, nikoli rozšíření prohlížeče.
- **Kde je ERATA užitečná:** lokální rozšíření prohlížeče, které spojuje kontrolu pravopisu a cílená pravidla pro rumunštinu, francouzštinu, španělštinu, portugalštinu a angličtinu s doplňováním diakritiky, vlastními pravidly a importovanými slovníky. U rumunštiny nalezené zdroje naznačují, že zavedená konkurence je poměrně slabá (Microsoft Editor kontroluje jen pravopis; stránka projektu LanguageTool pro rumunštinu neukazuje nedávné změny pravidel); odráží to veřejná prohlášení, nikoli srovnávací test.
- **Kde prohrává:** ERATA má asi 270 objektů-pravidel specifických pro jazyky, rozdělených mezi 27 jazyků, plus 12 společných pravidel a 2 kontroly stylu (hrubý, neauditovaný počet objektů), oproti tisícům pravidel na hlavní jazyk v LanguageTool; většina jazyků přidaných od 0.4.0 má 5 až 15 pravidel a opírá se hlavně o pravopis ze slovníku. Měření přesnosti/úplnosti na nezávislém korpusu neexistuje: hodnoticí sady napsal autor.

## Známá omezení
- Mnohem méně gramatických pravidel než dlouho zavedené kontrolory; žádná statistická vrstva pro chyby v existujících slovech (real-word errors).
- Kontroluje se jen prvních 80 000 znaků textu pole; zbytek zůstává nezkontrolován.
- Žádné Google Docs (editor na plátně), žádné mobilní zařízení, žádná integrace s desktopem ani textovými procesory.
- Automatizované testy v prohlížeči běží pouze v Chromiu. Firefox projde kontrolou `web-ext lint`, ale zde nebyl v prohlížeči spuštěn. Safari je netestováno.
- Krymská tatarština, rusínština a romština mají jen částečné seznamy slov: pravopis je ve výchozím stavu vypnutý a po zapnutí dává více falešných poplachů. Ostatní slovníky se liší stářím a kvalitou (některé pocházejí z let 2017–2019).
- Vestavěné slovníky GPL se dodávají pod vlastními licencemi, nikoli Apache-2.0. Balíček má zabalený asi 37 MB (rozbalený asi 150 MB), protože obsahuje 30 slovníků.
- Překlady rozhraní a dokumentů jsou nezkontrolované strojové překlady a hodnoticí sady napsal autor, takže nejde o nezávislé měřítko.
- Žádný nezávislý audit přístupnosti.
- Projekt je nový (první vydání z 18. listopadu 2026): zatím žádná uživatelská základna ani historie.

## Vývoj
Vyžaduje Node.js >= 24.
```bash
npm i            # nainstaluje závislosti
npm run dicts    # zkopíruje slovníky Hunspell do dict/
npm test         # jednotkové testy
npm run build    # vytvoří dist/chrome, dist/firefox, dist/safari
```
`npm run pack` navíc vytvoří archivy `.zip`.

## Přibalené slovníky a GPL

Slovníky jsou data třetích stran s vlastními licencemi (nikoli Apache-2.0); několik je pouze pod GPL. Pokud balík šíříte dál, musíte tyto licence dodržet. Úplné a rozhodující vysvětlení (anglicky): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licence
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Viz [LICENSE](LICENSE). Přibalené slovníky si ponechávají své vlastní licence ([dict/LICENSES.md](dict/LICENSES.md)).

## Podpora
Pokud je vám ERATA užitečná, můžete podpořit její vývoj: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Kvalita a bezpečnost

Hlášení zranitelností: [SECURITY.md](SECURITY.md). Aktualizace závislostí: Dependabot. Poznámky ke stavu testů (anglicky): [README.md](README.md#quality-and-security).
