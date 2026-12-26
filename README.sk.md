# ERATA — offline korektor pre prehliadač

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verzia: 0.5.2 · Posledná aktualizácia: 26. decembra 2026

ERATA je rozšírenie prehliadača, ktoré kontroluje pravopis, gramatiku, interpunkciu a typografiu **výlučne na vašom zariadení**. Žiadny účet, žiadny server, žiadna telemetria: váš text nikdy neopustí váš počítač. Je napísaná metódou clean-room (pozri [CLEANROOM.md](CLEANROOM.md)) a vydaná pod licenciou Apache-2.0.

## Funkcie
- Funguje v poliach `textarea`, `input` a `contenteditable`, vrátane rozšírených editorov. Podčiarknutia sa kreslia v samostatnej vrstve a **nikdy nemenia DOM stránky**.
- **Rozpoznávanie jazyka po odsekoch**, takže pasáže v cudzom jazyku nespúšťajú falošné poplachy.
- **Dôkladná podpora rumunčiny:** ș/ț s čiarkou pod písmenom namiesto cedilly, „să/sa“, „într-un“, „între 5 și 10“, čiarky pred „dar/însă“, názvy mesiacov malými písmenami, pleonazmy, klitiká a ďalšie.
- **Obnova diakritiky** (ro, fr, es, pt), uplatňovaná len tam, kde je oprava jednoznačná.
- Prístupné značky: typy chýb sa líšia tvarom čiary (vlnovka, plná, čiarkovaná, bodkovaná), nielen farbou.
- Osobný slovník, vlastné pravidlá s regulárnymi výrazmi, prepínač pre jednotlivé weby, import a export nastavení, import ľubovoľného slovníka Hunspell.
- Stránka Textové štúdio, „Opraviť všetko“, skóre čitateľnosti, dve štylistické kontroly (veľmi dlhé vety, blízke opakovania).
- Voliteľné prepisovanie pomocou **lokálneho** modelu (koncový bod kompatibilný s OpenAI, len na `localhost`), predvolene vypnuté.
- Rozhranie v 27 jazykoch: 8 základných (ro, en, fr, it, es, pt, de, hu), jazyky národnostných menšín Rumunska a, novinka 0.5.0, esperanto a latinčina. Jazyk rozhrania je nezávislý od kontrolovaného jazyka.

Skratky: `Alt+Shift+F` opraví všetko v aktívnom poli, `Alt+Shift+E` zapne alebo vypne ERATA na aktuálnom webe. Klávesnica: Alt+Shift+medzerník návrhy · Alt+Shift+M ponuka · Esc zavrieť.

## Všetky možnosti a funkcie
Všetko, čo možno nastaviť alebo použiť, na jednom mieste.

- **Kategórie kontroly.** Pravopis, gramatiku, interpunkciu, typografiu a štýl možno zapínať a vypínať samostatne.
- **Jazyky.** Automatické rozpoznávanie po odsekoch alebo vynútený jazyk pre pole (ponuka poľa, Textové štúdio); predvolený jazyk; variant angličtiny: US + GB, iba US alebo iba GB.
- **Rozhranie.** 27 jazykov rozhrania, nezávislých od kontrolovaného jazyka; rozloženie sprava doľava pre jidiš.
- **Tipy na štýl.** Prah „dlhej vety“ (15–120 slov, predvolene 40) a upozornenia na blízke opakovania.
- **Osobný slovník a ignorovanie.** Pridať slovo, ignorovať jedno upozornenie, vypnúť pravidlo (znova ho zapnete v nastaveniach), vypnúť ERATA na stránke; hlavný vypínač.
- **Vlastné pravidlá.** Vlastné regex pravidlá so vzorom, náhradou, správou a jazykom; nebezpečné alebo príliš zložité vzory sa odmietnu.
- **Slovníky.** Stav slovníka každého z 27 jazykov; import slovníka Hunspell (.aff + .dic alebo ZIP/.oxt/.xpi) a neskoršie odstránenie; voliteľný pravopis s čiastočnými zoznamami slov.
- **Opraviť všetko a diakritika.** „Opraviť všetko“, obnova diakritiky (ro, fr, es, pt) a stránka Textové štúdio s tlačidlom kopírovania.
- **Lokálne prepisovanie.** Predvolene vypnuté: názov modelu a koncový bod len na localhost; prehliadač žiada o povolenie.
- **V poli.** Odznak v poli zapnutý alebo vypnutý; skrytie vstavanej kontroly pravopisu prehliadača; polia označené `data-erata="off"` sa preskakujú.
- **Záloha.** Export a import všetkých nastavení do súboru JSON.
- **Skratky.** Alt+Shift+F opraviť všetko · Alt+Shift+E zap./vyp. na tejto stránke · Alt+Shift+medzerník návrhy · Alt+Shift+M ponuka · Esc zavrieť.
- **Prístupnosť.** Značky sa líšia tvarom čiary; rozhranie sleduje tmavú tému, vysoký kontrast, vynútené farby a obmedzený pohyb v systéme; ovládateľné klávesnicou; opravy sa oznamujú čítačkám obrazovky.

## Podporované jazyky — čo tam naozaj je
Od 0.5.0 má každý z 27 jazykov zabudovaný slovník, no kvalita, vek a licencia sa veľmi líšia. Tabuľka sa generuje z `dict/meta.json` (zdroj pravdy spolu s `dict/LICENSES.md`); „Pravidlá“ počíta objekty-pravidlá špecifické pre jazyk.

| Jazyk | Pravopis | Verzia slovníka | Dátum v pôvodnom zdroji | Použitá licencia | Kvalita | Pravidlá |
|---|---|---|---|---|---|---|
| English (en) | zabudovaný | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | úplný | 5 |
| Română (ro) | zabudovaný | 3.3.10 | 2026-07-27 | MPL-1.1 | úplný | 18 |
| Français (fr) | zabudovaný | 7.7 | 2026-07-04 | MPL-2.0 | úplný | 5 |
| Italiano (it) | zabudovaný | 5.1.1 | 2022-11-11 | GPL-3.0 | úplný | 11 |
| Español (es) | zabudovaný | 2.9 | 2025-02-13 | MPL-1.1 | úplný | 3 |
| Português (pt) | zabudovaný | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | úplný | 2 |
| Deutsch (de) | zabudovaný | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | úplný | 13 |
| Magyar (hu) | zabudovaný | 1.9 | 2025-12-16 | MPL-2.0 | úplný | 12 |
| Українська (uk) | zabudovaný | 6.7.5 | 2026-02-25 | MPL-1.1 | úplný | 15 |
| Türkçe (tr) | zabudovaný | 1.1.1 | 2023-12-30 | MPL-2.0 | úplný | 13 |
| Qırımtatarca (crh) | zabudovaný, predvolene vypnutý | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | zoznam slov | 6 |
| Русский (ru) | zabudovaný | 1.0.9 | 2026-08-19 | MPL-2.0 | úplný | 15 |
| Српски (sr) | zabudovaný | 2019-04 | 2019-04-20 | MPL-2.0 | úplný | 13 |
| Slovenčina (sk) | zabudovaný | 2.4.8 | 2024-09-13 | MPL-1.1 | úplný | 11 |
| Български (bg) | zabudovaný | 4.x | 2018-06-29 | GPL-2.0 | úplný | 14 |
| Hrvatski (hr) | zabudovaný | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | úplný | 12 |
| Ελληνικά (el) | zabudovaný | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | úplný | 12 |
| ייִדיש (yi) | zabudovaný | 9f537e5 | 2017-05-11 | GPL-3.0 | úplný | 6 |
| Čeština (cs) | zabudovaný | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | úplný | 13 |
| Polski (pl) | zabudovaný | 20260511 | 2026-06-10 | MPL-1.1 | úplný | 11 |
| Հայերեն (hy) | zabudovaný | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | úplný | 13 |
| Русиньскый (rue) | zabudovaný, predvolene vypnutý | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | zoznam slov | 6 |
| Shqip (sq) | zabudovaný | 1.26.11 | 2026-11-06 | GPL-3.0 | úplný | 9 |
| Македонски (mk) | zabudovaný | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | úplný | 10 |
| Romani (rmy) | zabudovaný, predvolene vypnutý | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | zoznam slov | 5 |
| Esperanto (eo) | zabudovaný | 2021-04 | 2021-04-11 | GPL-2.0 | úplný | 11 |
| Latina (la) | zabudovaný | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | úplný | 5 |

- **Kvalita.** *Úplný* je skutočný slovník Hunspell. *Zoznam slov* (crh, rmy, rue) je čiastočný zoznam, ktorý tento projekt zostavil zo slobodných zdrojov: pokrýva asi 92–94 % textu z tej istej oblasti, no len 44–67 % technického textu. Pravopis pre tieto tri jazyky je **predvolene vypnutý**; ak ho zapnete v nastaveniach, zobrazuje len nenápadné nápovedy, s viac falošnými poplachmi.
- **Licencie.** Slovníky sú dáta tretích strán s vlastnými licenciami, nie Apache-2.0. Niekoľko z nich je len pod GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) a dodáva sa pod GPL, nezmenených okrem prekódovania do UTF-8; ak autori ponúkajú viac licencií, stĺpec ukazuje tú, pod ktorou ich ERATA šíri. Podrobnosti: [dict/LICENSES.md](dict/LICENSES.md). Pri hr sa v pôvodnom súbore uvádza iba „LGPL/SISSL“, takže verzia LGPL (2.1) tam nie je určená.
- **Pravidlá.** Každý jazyk dostáva aj 12 spoločných pravidiel a 2 kontroly štýlu. Čísla počítajú objekty-pravidlá (mnohé zoskupujú viac vzorov) a nehovoria nič o správnosti; najhlbšia je rumunčina, kým en, es, pt, fr, la a rmy majú len niekoľko.
- Ľubovoľný iný slovník Hunspell sa dá importovať ako dvojica `.aff` + `.dic` alebo ako balík ZIP/`.oxt`/`.xpi` s jednou dvojicou; detektor jazyka pozná len 27 jazykov vyššie. V pamäti ostávajú najviac štyri slovníky (LRU); zabalený balík má asi 37 MB.

## Preklady
Rozhranie, tento README a prezentačná stránka existujú v 27 jazykoch. Osem z nich (ro, en, fr, it, es, pt, de, hu) sú základné jazyky projektu; sedemnásť pribudlo v 0.4.0 a dva (esperanto a latinčina) v 0.5.0. **Strojový preklad, ktorý zatiaľ neskontroloval rodený hovorca. Opravy sú vítané: https://github.com/chiuta/ERATA/issues** Najnižšia dôvera: rusínčina, romčina, krymská tatarčina, jidiš a latinčina; stredná: arménčina a albánčina. Dokumenty v `docs/l10n/` sú tiež strojovo preložené a rozhodujúci je anglický text. Preklad rozhrania nepridáva kontrolu pravopisu: čo sa skutočne kontroluje, ukazuje tabuľka vyššie.

## Súkromie
Všetka kontrola prebieha vo vnútri rozšírenia. Neexistuje žiadny server ERATA, účet, telemetria ani analytika a rozšírenie nežiada o povolenie na prístup k sieti. Jedinou výnimkou je voliteľné lokálne prepisovanie, predvolene vypnuté, ktoré môže odoslať jednu vetu na koncový bod na `localhost`/`127.0.0.1`, ktorý si sami zvolíte. Nastavenia, osobný slovník a importované slovníky zostávajú v `storage.local` a IndexedDB na vašom zariadení. Polia s heslami, e-mailovými adresami a číslami kariet, ako aj polia označené `data-erata="off"`, sa ignorujú. Okrem toho tlačidlo „Skontrolovať novú verziu“ vo vyskakovacom okne požiada `api.github.com` o zoznam vydaní, len keď ho stlačíte: GitHub vtedy uvidí vašu IP adresu a žiadny váš text sa neodosiela. Podrobnosti: [PRIVACY.md](PRIVACY.md).

## Inštalácia
Zatiaľ sa ERATA zostavuje zo zdrojového kódu.
```bash
npm i && npm run dicts && npm run build
```
- **Požiadavky:** prehliadače založené na Chromiume (Chrome, Edge, Opera) vo verzii 120 alebo novšej; Firefox 142 alebo novší; Safari 17 alebo novší (netestované).
- **Chrome / Edge / Opera:** otvorte `chrome://extensions`, zapnite „Režim pre vývojárov“, zvoľte „Načítať rozbalené“ a vyberte `dist/chrome`.
- **Firefox:** otvorte `about:debugging`, zvoľte „Načítať dočasný doplnok“ a vyberte `dist/firefox/manifest.json`.
- **Safari (cez Xcode, len macOS):** `xcrun safari-web-extension-converter dist/safari`, potom zostavte a spustite vygenerovaný projekt Xcode. Zostavenie pre Safari autor **netestoval**; pozri [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA neobsahuje ani neodvodzuje nič z kódu, pravidiel (XML/Java), dát ani textov hlásení programu LanguageTool či akéhokoľvek iného korektora. Parser Hunspell, pravidlá, detektor jazyka a algoritmy návrhov boli napísané od nuly na základe verejných opisov formátov a všeobecných znalostí gramatiky a typografie. Vstavané slovníky sú nezávislé projekty Hunspell s vlastnými licenciami ([dict/LICENSES.md](dict/LICENSES.md)). Celá metóda: [CLEANROOM.md](CLEANROOM.md).

## Porovnanie s alternatívami (stručne a úprimne)
Úplný opis so zdrojmi a výhradami: [docs/COMPARISON.md](docs/COMPARISON.md). Údaje o konkurentoch boli zozbierané z verejných stránok 2026-11-18; všetko, čo je tam označené ako *neoverené*, nie je potvrdené.

- **LanguageTool, Grammarly, Microsoft Editor:** oveľa širšie pokrytie gramatiky vo veľkých jazykoch (LanguageTool uvádza počty pravidiel v tisíckach pre angličtinu, francúzštinu, nemčinu, španielčinu a portugalčinu), k tomu funkcie na zlepšenie jasnosti a prepisovanie, Google Docs a mobilné zariadenia. Text štandardne odosielajú do cloudov svojich výrobcov. ERATA nie.
- **Harper:** tiež plne lokálny a veľmi aktívny, ale len pre angličtinu.
- **Natívna kontrola pravopisu v prehliadači:** v základnom režime lokálna, len pravopis, bez gramatiky.
- **Vale a LTeX+:** nástroje pre vývojárov, určené pre editory a príkazový riadok, nie rozšírenia prehliadača.
- **Kde je ERATA užitočná:** lokálne rozšírenie prehliadača, ktoré spája kontrolu pravopisu a cielené pravidlá pre rumunčinu, francúzštinu, španielčinu, portugalčinu a angličtinu, s obnovou diakritiky, vlastnými pravidlami a importovanými slovníkmi. Pri rumunčine nájdené zdroje naznačujú, že existujúce riešenia sú pomerne skromné (v Microsoft Editore len pravopis; stránka projektu LanguageTool pre rumunčinu neukazuje nedávne zmeny pravidiel); odráža to verejné vyhlásenia, nie porovnávací test.
- **Kde ERATA zaostáva:** ERATA má asi 270 objektov-pravidiel špecifických pre jazyky, rozdelených medzi 27 jazykov, plus 12 spoločných pravidiel a 2 kontroly štýlu (hrubý, neauditovaný počet objektov), oproti tisíckam pravidiel na hlavný jazyk v LanguageTool; väčšina jazykov pridaných od 0.4.0 má 5 až 15 pravidiel a opiera sa najmä o pravopis zo slovníka. Meranie presnosti/úplnosti na nezávislom korpuse neexistuje: hodnotiace sady napísal autor.

## Známe obmedzenia
- Výrazne menej gramatických pravidiel než dlhodobo zavedené kontroly; žiadna štatistická vrstva pre chyby v existujúcich slovách.
- Kontroluje sa len prvých 80 000 znakov textu poľa; zvyšok zostáva nekontrolovaný.
- Žiadne Google Docs (editor na plátne), žiadna mobilná verzia, žiadna integrácia s desktopovými aplikáciami ani textovými procesormi.
- Automatizované testy v prehliadači bežia len v Chromiu. Firefox prechádza príkazom `web-ext lint`, ale tu nebol spustený v prehliadači. Safari nie je testovaný.
- Krymská tatarčina, rusínčina a romčina majú len čiastočné zoznamy slov: pravopis je predvolene vypnutý a po zapnutí dáva viac falošných poplachov. Ostatné slovníky sa líšia vekom a kvalitou (niektoré pochádzajú z rokov 2017–2019).
- Zabudované slovníky GPL sa dodávajú pod vlastnými licenciami, nie Apache-2.0. Balík má zabalený asi 37 MB (rozbalený asi 150 MB), pretože obsahuje 30 slovníkov.
- Preklady rozhrania a dokumentov sú neskontrolované strojové preklady a hodnotiace sady napísal autor, takže nejde o nezávislé meradlo.
- Žiadny nezávislý audit prístupnosti.
- Projekt je nový (prvé vydania z 18. novembra 2026): zatiaľ nemá používateľskú základňu ani históriu.

## Vývoj
Vyžaduje Node.js >= 24.
```bash
npm i            # nainštaluje závislosti
npm run dicts    # skopíruje slovníky Hunspell do dict/
npm test         # jednotkové testy
npm run build    # vytvorí dist/chrome, dist/firefox, dist/safari
```
`npm run pack` navyše vytvorí archívy `.zip`.

## Pribalené slovníky a GPL

Slovníky sú údaje tretích strán s vlastnými licenciami (nie Apache-2.0); viaceré sú výlučne pod GPL. Ak balík šírite ďalej, musíte tieto licencie dodržať. Úplné a rozhodujúce vysvetlenie (po anglicky): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licencia
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Pozri [LICENSE](LICENSE). Vstavané slovníky si ponechávajú vlastné licencie ([dict/LICENSES.md](dict/LICENSES.md)).

## Podpora
Ak je vám ERATA užitočná, môžete podporiť jej vývoj: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Kvalita a bezpečnosť

Hlásenie zraniteľností: [SECURITY.md](SECURITY.md). Aktualizácie závislostí: Dependabot. Poznámky o stave testov (po anglicky): [README.md](README.md#quality-and-security).
