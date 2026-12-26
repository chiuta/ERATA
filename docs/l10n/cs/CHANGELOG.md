# Seznam změn

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · **Čeština** · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Verze: 0.5.2 · Poslední aktualizace: 26. prosince 2026

## 0.5.2 — 2026-12-26
### Přidáno
- Tlačítko **„Zkontrolovat novou verzi“** ve vyskakovacím okně, ve všech 27 jazycích rozhraní. Jen po stisknutí požádá `api.github.com` o seznam vydání a oznámí, zda existuje novější; nic se nestahuje ani neinstaluje. GitHub tehdy uvidí vaši IP adresu. Zásady zabezpečení obsahu nyní povolují i připojení k `api.github.com` a k žádné jiné vnější adrese; žádné nové oprávnění.

## 0.5.1 — 2026-11-28
### Změněno
- **Bezpečnostní audit.** Zasílání zpráv mezi skriptem stránky a skriptem na pozadí je omezeno; zásady zabezpečení obsahu uzamykají stránky rozšíření (žádný vzdálený skript, rámec ani data); volitelné přepisování místním modelem přijímá jen běžné http adresy `localhost` / `127.0.0.1`, bez přihlašovacích údajů, a odmítá přesměrování; sestavení je reprodukovatelné a selže při jakémkoli jiném síťovém volání, eval nebo vkládání HTML; `LICENSE` a `NOTICE` jsou součástí balíčku; akce CI jsou připnuty na SHA commitů.
- **Licence slovníků.** Ke každému slovníku se dodávají oznámení o licenci; bulharština se nyní šíří pod GPL-2.0 (připnutá revize zdroje obsahuje jen tento text; trojí licenci dokládají pouze metadata npm) a patří do seznamu „jen GPL“; u chorvatštiny README uvádí, že verze LGPL není ve zdroji určena.

### Opraveno
- **Dokumentace, překlady a web:** instalační příkaz pro Safari (`dist/safari`), zastaralá nebo neověřená tvrzení v porovnáních, velikosti a verze, řádek s požadavky, opravy smíšených písem a terminologie v rozhraní a README, text o soukromí odpovídající skutečným oprávněním, meta značky webu, rozložení zprava doleva a přetékání na malých obrazovkách.
- Různé opravy z auditů jádra a rozšíření.

## 0.5.0 — 2026-11-28
### Přidáno
- **27 jazyků**: k 25 jazykům verze 0.4.0 přibývají esperanto a latina (rozhraní, README, prezentační stránka, balíčky pravidel, slovníky). Jejich překlady jsou strojové překlady, které dosud neprověřili rodilí mluvčí (nejnižší důvěryhodnost: latina, dále rue, rmy, crh, yi; střední: hy, sq).
- **Přibalené slovníky Hunspell pro všech 27 jazyků** (30 souborů slovníků: en-GB, pt-PT a srbština v latince jsou varianty). Dříve byly přibaleny jen ro, en, fr, es a pt. Každý slovník si zachovává vlastní licenci, uvedenou spolu s verzí, datem původního vydání a SHA-256 v `dict/LICENSES.md` a `dict/meta.json`; několik z nich je pouze pod GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) a je distribuováno pod GPL, nikoli pod MIT.
- **Částečné seznamy slov** vytvořené projektem z volných zdrojů pro krymskou tatarštinu, rusínštinu a romštinu (pokrytí asi 92–94 % textu ze stejné oblasti, 44–67 % odborného textu). Kontrola pravopisu s nimi je **ve výchozím stavu vypnutá**; volba ji zapne a zobrazuje pouze nenápadné nápovědy.
- Vlastní balíčky pravidel pro všech 27 jazyků (asi 270 jazykově specifických objektů pravidel plus 12 sdílených a 2 stylistické kontroly); balíčky pro němčinu a italštinu se rozrostly z hrstky na 13 a 11 pravidel. Registr je generován příkazem `npm run rules`.
- **Import slovníku ze ZIPu** (`.zip`, `.oxt`, `.xpi`), který obsahuje právě jeden soubor `.aff` a jeden `.dic`, vedle dvojice souborů; čte se minimálním vestavěným čtečem ZIPu, na disk se nic nezapisuje.
- Rozpoznávání jazyka rozšířeno na všech 27 jazyků, s hodnoticí sadou krátkých úryvků.
- Dokumentace aktualizována: tabulka v README generovaná z `dict/meta.json`, `docs/COMPARISON.md` uveden do souladu s aktuálním stavem, jazykové lišty u každého přeloženého dokumentu (`node scripts/doc-bars.mjs`).

### Změněno
- Slovníky se načítají líně, při prvním použití jazyka, a v paměti jich zůstávají nejvýše čtyři (LRU, s ochranou nedávno použitých a pevným limitem), takže dokument ve více jazycích je nenačítá znovu u každého odstavce. Balíček vyrostl z asi 3 MB na asi 37 MB po zazipování.
- Engine Hunspell: homonymní položky si zachovávají vlastní příznaky, kombinace předpony a přípony, cirkumfixy, složeniny v polynomiálním čase, řecká velká písmena bez tonosu, turkické přípony s apostrofem, volitelné makrony v latině, rovnocenné jidiš pravopisy.

### Opraveno
- Pravidlo jazyka, které navrhuje náhradu pro stejný rozsah, má nyní přednost před obecným pravopisným upozorněním; změna pouze velikosti písmen se již nenabízí jako bezpečná oprava (nikdy v němčině, kde velká písmena rozlišují podstatná jména).
- Pravopis se kontroluje pouze u slov psaných písmem jazyka odstavce; spojovníkové složeniny hlásí pouze neznámé části.
- Pravidla: opraveny falešně pozitivní i falešně negativní výsledky v několika sdílených pravidlech a v pravidlech pro němčinu a italštinu.

### Známé nedostatky
- Všechny překlady rozhraní a dokumentů jsou nerecenzované strojové překlady; rozhodující je anglický text.
- Hodnoticí sady psal autor; neexistuje nezávislý benchmark. Balíčky pravidel jsou ve většině jazyků malé.
- Firefox je prověřen linterem, ale nespouštěn; Safari netestováno. Částečné seznamy slov při zapnutí způsobují více falešných poplachů.

## 0.4.1 — 2026-11-28
### Opraveno
- Podtržení a karta při najetí byly v prvcích `<input>` v Chrome 159 posunuty o vnitřní okraj pole, protože Chrome u vstupů hlásí přes `clientLeft`/`clientWidth` obsahový box (nikoli box s vnitřním okrajem). Box pole se nyní odvozuje způsobem, který funguje s oběma chováními. Zjištěno spuštěním auditu Chromium na novějším prohlížeči v CI.
- Testovací sada: podpixelové (LCD) vyhlazování textu zanechávalo načervenalé okraje, které pixelové kontroly na běhounu CI počítaly jako podtržení; audit je nyní vypíná a v CI je opět blokující. Snímky selhání a geometrická diagnostika se uchovávají.

## 0.4.0 — 2026-11-27
### Přidáno
- Rozhraní, README a prezentační stránka ve **25 jazycích**: 8 základních plus jazyky národnostních menšin Rumunska (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Nových 17 jsou strojové překlady, které dosud neprověřili rodilí mluvčí (nejnižší důvěryhodnost: rue, rmy, crh, yi; střední: hy, sq). Metadata obchodů (`_locales`) pouze pro lokalizace, které obchody prohlížečů přijímají. Jidiš je sázeno zprava doleva.
- Přístup z klávesnice: `Alt+Shift+Space` otevře návrhy u kurzoru, `Alt+Shift+M` otevře nabídku pole; past na fokus, Esc, obnovení fokusu, lokalizované popisky ARIA.
- `npm run eval`: přesnost/úplnost/F1 podle jazyka a pravidla na označené sadě psané autorem (nikoli nezávislé), falešné poplachy na 1000 slov na správných korpusech psaných autorem, úspěšnost rozpoznání jazyka.
- Prezentační stránka se nyní sestavuje z `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); texty rozhraní jsou v `extension/i18n/*.js`.

### Opraveno (druhý adverzní audit)
- Engine: kvadratický čas u vstupů o velikosti 1 MB (dělení vět, okolí slov, RO_SA): z více než 120 s na méně než 4 s; pevný časový rozpočet.
- Hunspell: nekonečná smyčka u `REP ^`/`$`, exponenciální složeniny, pomalé francouzské návrhy (~1,2 s na ~0,2 s); poškozené slovníky/BOM/CRLF/UTF-16/ve starších kódováních se načtou s varováním místo vyhození výjimky.
- Pravidla: falešně pozitivní/negativní výsledky v EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; vlastní jména a cizojazyčné citace již nevyvolávají pravopisná upozornění; tři neidempotentní případy `fixAll`.
- Rozpoznávání jazyka u krátkých úryvků (3–50 slov): z 76,9 % na 97,5 % na autorově sadě.
- Mezipaměť: kolize podpisů, zastaralé výsledky po zneplatnění, otrava vadným slovníkem; volby jsou sanitizovány; nebezpečná (ReDoS) uživatelská pravidla jsou odmítána v enginu i v rozšíření, s lokalizovanou zprávou.
- Rozšíření: UI neviditelné pod modálním `<dialog>`/popoverem/na celé obrazovce (nyní ve vrchní vrstvě); chybějící podtržení při přísném CSP; chybná geometrie při transformacích CSS, zoomu, svislém textu, RTL a oříznutých rolovacích kontejnerech; chráněna kompozice IME, nativní undo a výběr; ošetřen uspaný/osiřelý service worker (opakování, odznak „spojení ztraceno“).
- Soukromí: pole hesla přepnuté na text („zobrazit heslo“) zůstává vyloučeno; detekce citlivých polí používá `type`/`autocomplete`/`inputmode` místo široké regulárky názvu; síťový protokol ukazuje 0 externích požadavků z rozšíření.
- Přístupnost: paleta s kontrastem AA, opravy forced-colors, stav „Kontroluji…“.

### Známé nedostatky
- Zprávy enginu (vysvětlení pravidel) jsou lokalizovány pouze do kontrolovaného jazyka/angličtiny, nikoli do 25 jazyků rozhraní.
- Hodnoticí sady psal autor; neexistuje nezávislý benchmark. Žádná kontrola pravopisu pro maďarštinu ani jiné menšinové jazyky: překlad rozhraní nepřidává slovník.
- Firefox je prověřen linterem, ale nespouštěn; Safari netestováno. Otočený contenteditable nemá podtržení; drobné iframy kartu ořezávají.

## 0.3.0 — 2026-11-18
- Adverzní audit enginu, pravidel a rozšíření.
- Přidán `docs/COMPARISON.md`: adverzní srovnání s alternativami opírající se o zdroje (neověřená fakta jsou označena).
- Rozhraní dostupné v 8 jazycích: ro, en, fr, it, es, pt, de, hu.
- Dokumentace v 8 jazycích (README.md plus README.ro/fr/it/es/pt/de/hu.md); README nyní přesně uvádí, že ro, en, fr, es a pt mají vyhrazené balíčky pravidel a de a it minimální.
- Maďarština: pouze rozhraní, zatím bez kontroly pravopisu a bez pravidel (v dokumentaci řečeno otevřeně).
- Přidána prezentační stránka.
- Řádek licence aktualizován na „Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)“.

### Opraveno
- Engine: kvadratický tokenizér na dlouhých úsecích (4,7 s -> 47 ms), katastrofální backtracking v SENTENCE_CAPITAL a RO_VIRGULA_DAR, O(n^2) řešení překryvů, limit shod na odstavec, binární vyhledávání v chráněných rozsazích.
- Engine: mezipaměť výsledků je nyní klíčována celým osobním slovníkem.
- Rozšíření: poškozená uložená nastavení jsou sanitizována; nebezpečná/ReDoS uživatelská regulární pravidla jsou odmítána; import slovníku toleruje neznámá kódování (cp1250 apod.).
- UI: přidána italština, portugalština, němčina a maďarština (8 jazyků), lokalizovaný název/popis rozšíření (_locales).
- Známé nedostatky: navigace pouze klávesnicí v kartě/panelu, IME, přemístění v zanořených rolovacích oblastech, několik řetězců aria dosud nelokalizováno; maďarština zatím nemá kontrolu pravopisu.

## 0.2.0 — 2026-11-18
- ro: 11 nových pravidel (klitika, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y“, vokativ, složeniny).
- pt: pravidla; de a it: balíčky pravidel (slovník importovaný uživatelem).
- Cíl sestavení pro Safari (netestováno) a workflow pro macOS.

## 0.1.0 — 2026-11-18
- Clean-room engine: vlastní parser Hunspell, návrhy, rozpoznávání jazyka po odstavcích.
- Jazyky: ro, en (US/GB), fr, es, pt (pravopis); vyhrazená pravidla pro ro, en, fr, es.
- Obnova diakritiky (ro/fr/es/pt) a „Opravit vše“.
- Rozšíření MV3: textarea, input, contenteditable; popup, nastavení, Textové studio.
- Osobní slovník, vlastní pravidla (regex), import slovníků Hunspell, volitelné lokální přeformulování.
