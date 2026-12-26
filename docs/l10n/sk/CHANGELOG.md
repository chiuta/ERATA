# Zoznam zmien

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · **Slovenčina** · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Verzia: 0.5.2 · Posledná aktualizácia: 26. decembra 2026

## 0.5.2 — 2026-12-26
### Pridané
- Tlačidlo **„Skontrolovať novú verziu“** vo vyskakovacom okne, vo všetkých 27 jazykoch rozhrania. Len po stlačení požiada `api.github.com` o zoznam vydaní a oznámi, či existuje novšie; nič sa nesťahuje ani neinštaluje. GitHub vtedy uvidí vašu IP adresu. Politika zabezpečenia obsahu teraz povoľuje aj pripojenie k `api.github.com` a k žiadnej inej vonkajšej adrese; žiadne nové povolenie.

## 0.5.1 — 2026-11-28
### Zmenené
- **Bezpečnostný audit.** Posielanie správ medzi skriptom stránky a skriptom na pozadí je obmedzené; politika zabezpečenia obsahu uzamyká stránky rozšírenia (žiadny vzdialený skript, rámec ani dáta); voliteľné prepisovanie lokálnym modelom prijíma iba obyčajné http adresy `localhost` / `127.0.0.1`, bez prihlasovacích údajov, a odmieta presmerovania; zostavenie je reprodukovateľné a zlyhá pri akomkoľvek inom sieťovom volaní, eval alebo vkladaní HTML; `LICENSE` a `NOTICE` sú súčasťou balíka; akcie CI sú pripnuté na SHA commitov.
- **Licencie slovníkov.** Ku každému slovníku sa dodávajú oznámenia o licencii; bulharčina sa teraz šíri pod GPL-2.0 (pripnutá revízia zdroja obsahuje iba tento text; trojitú licenciu dokladajú len metadáta npm) a patrí do zoznamu „iba GPL“; pri chorvátčine README uvádza, že verzia LGPL nie je v zdroji určená.

### Opravené
- **Dokumentácia, preklady a stránka:** inštalačný príkaz pre Safari (`dist/safari`), zastarané alebo neoverené tvrdenia v porovnaniach, veľkosti a verzie, riadok s požiadavkami, opravy zmiešaných písiem a terminológie v rozhraní a README, text o súkromí zodpovedajúci skutočným povoleniam, meta značky stránky, rozloženie sprava doľava a pretekanie na malých obrazovkách.
- Rôzne opravy z auditov jadra a rozšírenia.

## 0.5.0 — 2026-11-28
### Pridané
- **27 jazykov**: k 25 jazykom verzie 0.4.0 pribúdajú esperanto a latinčina (rozhranie, README, prezentačná stránka, balíky pravidiel, slovníky). Ich preklady sú strojové preklady, ktoré zatiaľ neskontrolovali rodení hovoriaci (najnižšia dôvera: latinčina, ďalej rue, rmy, crh, yi; stredná: hy, sq).
- **Priložené slovníky Hunspell pre všetkých 27 jazykov** (30 súborov slovníkov: en-GB, pt-PT a srbčina v latinke sú varianty). Predtým boli priložené len ro, en, fr, es a pt. Každý slovník si zachováva vlastnú licenciu, uvedenú spolu s verziou, dátumom pôvodného vydania a SHA-256 v `dict/LICENSES.md` a `dict/meta.json`; niekoľko z nich je len pod GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) a distribuuje sa pod GPL, nie pod MIT.
- **Čiastočné zoznamy slov** vytvorené projektom z voľných zdrojov pre krymskú tatarčinu, rusínčinu a rómčinu (pokrytie približne 92–94 % textu z rovnakej oblasti, 44–67 % odborného textu). Kontrola pravopisu s nimi je **predvolene vypnutá**; voľba ju zapne a zobrazuje len nenápadné rady.
- Vlastné balíky pravidiel pre všetkých 27 jazykov (približne 270 jazykovo špecifických objektov pravidiel plus 12 zdieľaných a 2 štylistické kontroly); balíky pre nemčinu a taliančinu narástli z hŕstky na 13 a 11 pravidiel. Register sa generuje príkazom `npm run rules`.
- **Import slovníka zo ZIPu** (`.zip`, `.oxt`, `.xpi`) obsahujúceho práve jeden súbor `.aff` a jeden `.dic`, popri dvojici súborov; číta sa minimálnym vstavaným čítačom ZIPu, na disk sa nič nezapisuje.
- Rozpoznávanie jazyka rozšírené na všetkých 27 jazykov, s hodnotiacou sadou krátkych úryvkov.
- Dokumentácia aktualizovaná: tabuľka v README generovaná z `dict/meta.json`, `docs/COMPARISON.md` uvedený do súladu s aktuálnym stavom, jazykové lišty pri každom preloženom dokumente (`node scripts/doc-bars.mjs`).

### Zmenené
- Slovníky sa načítavajú lenivo, pri prvom použití jazyka, a v pamäti ich zostáva najviac štyri (LRU, s ochranou nedávno použitých a pevným limitom), takže dokument vo viacerých jazykoch ich nenačítava znova pri každom odseku. Balík vyrástol z približne 3 MB na približne 37 MB po zazipovaní.
- Engine Hunspell: homonymné položky si zachovávajú vlastné príznaky, kombinácie predpony a prípony, cirkumfixy, zloženiny v polynomiálnom čase, grécke veľké písmená bez tonosu, turkické prípony s apostrofom, voliteľné makróny v latinčine, rovnocenné jidiš pravopisy.

### Opravené
- Jazykové pravidlo, ktoré navrhuje náhradu pre ten istý rozsah, má teraz prednosť pred všeobecným pravopisným upozornením; zmena iba veľkosti písmen sa už neponúka ako bezpečná oprava (nikdy v nemčine, kde veľké písmená rozlišujú podstatné mená).
- Pravopis sa kontroluje len pri slovách písaných písmom jazyka odseku; spojovníkové zloženiny hlásia len neznáme časti.
- Pravidlá: opravené falošne pozitívne aj falošne negatívne výsledky v niekoľkých zdieľaných pravidlách a v pravidlách pre nemčinu a taliančinu.

### Známe nedostatky
- Všetky preklady rozhrania a dokumentov sú neoverené strojové preklady; rozhodujúci je anglický text.
- Hodnotiace sady napísal autor; neexistuje nezávislý benchmark. Balíky pravidiel sú vo väčšine jazykov malé.
- Firefox je skontrolovaný linterom, ale nespúšťaný; Safari netestované. Čiastočné zoznamy slov pri zapnutí spôsobujú viac falošných poplachov.

## 0.4.1 — 2026-11-28
### Opravené
- Podčiarknutia a karta pri prechode myšou boli v prvkoch `<input>` v Chrome 159 posunuté o vnútorný okraj poľa, pretože Chrome pri vstupoch hlási cez `clientLeft`/`clientWidth` obsahový box (nie box s vnútorným okrajom). Box poľa sa teraz odvodzuje spôsobom, ktorý funguje s oboma správaniami. Zistené spustením auditu Chromium na novšom prehliadači v CI.
- Testovacia sada: podpixelové (LCD) vyhladzovanie textu zanechávalo načervenalé okraje, ktoré pixelové kontroly na bežci CI počítali ako podčiarknutia; audit ho teraz vypína a v CI je opäť blokujúci. Snímky zlyhaní a geometrická diagnostika sa uchovávajú.

## 0.4.0 — 2026-11-27
### Pridané
- Rozhranie, README a prezentačná stránka v **25 jazykoch**: 8 základných plus jazyky národnostných menšín Rumunska (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Nových 17 sú strojové preklady, ktoré zatiaľ neskontrolovali rodení hovoriaci (najnižšia dôvera: rue, rmy, crh, yi; stredná: hy, sq). Metadáta obchodov (`_locales`) len pre lokalizácie, ktoré obchody prehliadačov prijímajú. Jidiš je sadzané sprava doľava.
- Prístup z klávesnice: `Alt+Shift+Space` otvorí návrhy pri kurzore, `Alt+Shift+M` otvorí ponuku poľa; pasca fokusu, Esc, obnovenie fokusu, lokalizované popisky ARIA.
- `npm run eval`: presnosť/úplnosť/F1 podľa jazyka a pravidla na označenej sade napísanej autorom (nie nezávislej), falošné poplachy na 1000 slov na správnych korpusoch napísaných autorom, úspešnosť rozpoznania jazyka.
- Prezentačná stránka sa teraz zostavuje z `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); texty rozhrania sú v `extension/i18n/*.js`.

### Opravené (druhý adverzný audit)
- Engine: kvadratický čas pri vstupoch s veľkosťou 1 MB (delenie viet, okolie slov, RO_SA): z viac ako 120 s na menej ako 4 s; pevný časový rozpočet.
- Hunspell: nekonečná slučka pri `REP ^`/`$`, exponenciálne zloženiny, pomalé francúzske návrhy (~1,2 s na ~0,2 s); poškodené slovníky/BOM/CRLF/UTF-16/v starších kódovaniach sa načítajú s varovaním namiesto vyhodenia výnimky.
- Pravidlá: falošne pozitívne/negatívne výsledky v EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; vlastné mená a cudzojazyčné citácie už nevyvolávajú pravopisné upozornenia; tri neidempotentné prípady `fixAll`.
- Rozpoznávanie jazyka pri krátkych úryvkoch (3–50 slov): z 76,9 % na 97,5 % na autorovej sade.
- Vyrovnávacia pamäť: kolízie podpisov, zastarané výsledky po zneplatnení, otrava chybným slovníkom; voľby sú sanitizované; nebezpečné (ReDoS) používateľské pravidlá sú odmietané v engine aj v rozšírení, s lokalizovanou správou.
- Rozšírenie: UI neviditeľné pod modálnym `<dialog>`/popoverom/na celej obrazovke (teraz vo vrchnej vrstve); chýbajúce podčiarknutia pri prísnom CSP; nesprávna geometria pri transformáciách CSS, zoome, zvislom texte, RTL a orezaných rolovacích kontajneroch; chránená kompozícia IME, natívne undo a výber; ošetrený uspatý/osirelý service worker (opakovanie, odznak „spojenie stratené“).
- Súkromie: pole hesla prepnuté na text („zobraziť heslo“) zostáva vylúčené; detekcia citlivých polí používa `type`/`autocomplete`/`inputmode` namiesto širokého regulárneho výrazu názvu; sieťový protokol ukazuje 0 externých požiadaviek z rozšírenia.
- Prístupnosť: paleta s kontrastom AA, opravy forced-colors, stav „Kontrolujem…“.

### Známe nedostatky
- Správy enginu (vysvetlenia pravidiel) sú lokalizované len do kontrolovaného jazyka/angličtiny, nie do 25 jazykov rozhrania.
- Hodnotiace sady napísal autor; neexistuje nezávislý benchmark. Žiadna kontrola pravopisu pre maďarčinu ani iné menšinové jazyky: preklad rozhrania nepridáva slovník.
- Firefox je skontrolovaný linterom, ale nespúšťaný; Safari netestované. Otočený contenteditable nemá podčiarknutia; drobné iframy kartu orezávajú.

## 0.3.0 — 2026-11-18
- Adverzný audit enginu, pravidiel a rozšírenia.
- Pridaný `docs/COMPARISON.md`: adverzné porovnanie s alternatívami opierajúce sa o zdroje (neoverené fakty sú označené).
- Rozhranie dostupné v 8 jazykoch: ro, en, fr, it, es, pt, de, hu.
- Dokumentácia v 8 jazykoch (README.md plus README.ro/fr/it/es/pt/de/hu.md); README teraz presne uvádza, že ro, en, fr, es a pt majú vyhradené balíky pravidiel a de a it minimálne.
- Maďarčina: len rozhranie, zatiaľ bez kontroly pravopisu a bez pravidiel (v dokumentácii uvedené otvorene).
- Pridaná prezentačná stránka.
- Riadok licencie aktualizovaný na „Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)“.

### Opravené
- Engine: kvadratický tokenizér na dlhých úsekoch (4,7 s -> 47 ms), katastrofálny backtracking v SENTENCE_CAPITAL a RO_VIRGULA_DAR, O(n^2) riešenie prekryvov, limit zhôd na odsek, binárne vyhľadávanie v chránených rozsahoch.
- Engine: vyrovnávacia pamäť výsledkov je teraz kľúčovaná celým osobným slovníkom.
- Rozšírenie: poškodené uložené nastavenia sú sanitizované; nebezpečné/ReDoS používateľské regulárne pravidlá sú odmietané; import slovníka toleruje neznáme kódovania (cp1250 atď.).
- UI: pridaná taliančina, portugalčina, nemčina a maďarčina (8 jazykov), lokalizovaný názov/popis rozšírenia (_locales).
- Známe nedostatky: navigácia iba klávesnicou v karte/paneli, IME, premiestnenie v zanorených rolovacích oblastiach, niekoľko reťazcov aria zatiaľ nelokalizovaných; maďarčina zatiaľ nemá kontrolu pravopisu.

## 0.2.0 — 2026-11-18
- ro: 11 nových pravidiel (klitiká, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y“, vokatív, zloženiny).
- pt: pravidlá; de a it: balíky pravidiel (slovník importovaný používateľom).
- Cieľ zostavenia pre Safari (netestované) a workflow pre macOS.

## 0.1.0 — 2026-11-18
- Clean-room engine: vlastný parser Hunspell, návrhy, rozpoznávanie jazyka po odsekoch.
- Jazyky: ro, en (US/GB), fr, es, pt (pravopis); vyhradené pravidlá pre ro, en, fr, es.
- Obnova diakritiky (ro/fr/es/pt) a „Opraviť všetko“.
- Rozšírenie MV3: textarea, input, contenteditable; popup, nastavenia, Textové štúdio.
- Osobný slovník, vlastné pravidlá (regex), import slovníkov Hunspell, voliteľné lokálne preformulovanie.
