# ERATA 0.5 oproti alternatívam: adverzné porovnanie

[English](../../COMPARISON.md) · [Română](../ro/COMPARISON.md) · [Français](../fr/COMPARISON.md) · [Italiano](../it/COMPARISON.md) · [Español](../es/COMPARISON.md) · [Português](../pt/COMPARISON.md) · [Deutsch](../de/COMPARISON.md) · [Magyar](../hu/COMPARISON.md) · [Українська](../uk/COMPARISON.md) · [Türkçe](../tr/COMPARISON.md) · [Qırımtatarca](../crh/COMPARISON.md) · [Русский](../ru/COMPARISON.md) · [Српски](../sr/COMPARISON.md) · **Slovenčina** · [Български](../bg/COMPARISON.md) · [Hrvatski](../hr/COMPARISON.md) · [Ελληνικά](../el/COMPARISON.md) · [ייִדיש](../yi/COMPARISON.md) · [Čeština](../cs/COMPARISON.md) · [Polski](../pl/COMPARISON.md) · [Հայերեն](../hy/COMPARISON.md) · [Русиньскый](../rue/COMPARISON.md) · [Shqip](../sq/COMPARISON.md) · [Македонски](../mk/COMPARISON.md) · [Romani](../rmy/COMPARISON.md) · [Esperanto](../eo/COMPARISON.md) · [Latina](../la/COMPARISON.md)

Verzia: 0.5.1 · Posledná aktualizácia: 28. novembra 2026

Pripravené 18. novembra 2026 pre ERATA 0.3 a aktualizované 28. novembra 2026 pre ERATA 0.5.0: aktualizované boli iba tvrdenia o ERATA, zatiaľ čo fakty o konkurentoch sú tie, ktoré boli zhromaždené 2026-11-18, a neboli znova overované. Ku všetkým webovým zdrojom sa pristupovalo 2026-11-18 a použité boli iba verejné stránky produktov, dokumentácia, cenníky, zásady ochrany osobných údajov a záznamy v obchodoch s rozšíreniami. Nebol otvorený žiadny zdrojový kód ani súbory pravidiel LanguageTool (obmedzenie clean-room, pozri CLEANROOM.md). Tam, kde sa fakt dal nájsť iba u agregátora tretej strany, je označený **[tretia strana]**; tam, kde sa zdroje rozchádzajú alebo sa nenašlo nič, je označený **[neoverené]**. Údaje o ERATA pochádzajú z prepočtu repozitára v `chiuta/ERATA` a tam, kde je to uvedené, sú približné.

## 1. Metóda a výhrady

Vlastné čísla ERATA boli zmerané lokálne 28. novembra 2026 (verzia 0.5.0): `src/core/rules/` registruje 269 jazykovo špecifických objektov pravidiel pre 27 jazykov (napríklad ro 18, bg 14, de 13, hu 12, it 11, en 5, fr 5, es 3, pt 2), plus 12 jazykovo nezávislých pravidiel a 2 štylistické pravidlá v `src/core/style.js`. Mnohé z týchto objektov sú „tabuľkové pravidlá“, ktoré spájajú niekoľko regulárnych vzorov, takže počet objektov nie je ani počtom vzorov, ani mierou kvality; odhad približne sto kontrol z verzie 0.3 tento počet nahrádza, ale stále nie je auditovaný. Priložené slovníky Hunspell teraz existujú pre všetkých 27 jazykov (`dict/meta.json`; 30 súborov slovníkov), ale tri z nich (crh, rmy, rue) sú čiastočné zoznamy slov s kontrolou pravopisu predvolene vypnutou a väčšina sú dáta tretích strán pod vlastnými licenciami, niekoľko iba GPL (`dict/LICENSES.md`). Detektor jazyka pokrýva všetkých 27 jazykov.

Počty pravidiel konkurentov výrobcovia takmer nikdy nezverejňujú. Jediná verejná štatistika podľa jazykov, ktorá sa pre engine LanguageTool našla, pochádza zo stránky dokumentácie projektu a opisuje LanguageTool 6.6 (27. marca 2025), je teda stará približne 20 mesiacov. Každé číslo konkurentov nižšie berte ako dolnú hranicu toho, čo existuje dnes, a ako momentku, nie aktuálny počet.

Poznámka ku kvalite dôkazov: limity bezplatnej verzie a ceny Premium LanguageTool si medzi zdrojmi odporujú (pozri oddiel 3.1). Ceny Grammarly, Ginger a Reverso pochádzajú väčšinou z agregátorov tretích strán, pretože oficiálne cenníky sa nástrojom na výskum nepodarilo načítať.

## 2. Súhrnná matica

Legenda: Y = áno, N = nie, P = čiastočne, ? = neoverené.

| Schopnosť | ERATA 0.5 | LanguageTool Free | LanguageTool Premium | Harper | Grammarly Free | Microsoft Editor | Natívne Chrome/Firefox | Vale | Ginger / Reverso | LTeX+ (ltex-ls-plus) |
|---|---|---|---|---|---|---|---|---|---|---|
| Beží úplne lokálne | Y | N predvolene (webová kontrola) | N predvolene | Y | N | N pre gramatiku; pravopis lokálne len v režime Edge „Basic“ | Y pre základný pravopis; N pre „Enhanced“ v Chrome | Y | N | P (možný priložený engine; hostované API voliteľné) [neoverené podrobnosti] |
| Text opúšťa zariadenie | Nie (iba voliteľné preformulovanie na localhoste) | Áno, na servery výrobcu | Áno | Nie | Áno (AWS, USA) | Áno (cloud Microsoftu) | Nie (základné); Áno (Enhanced v Chrome) | Nie | Áno | Nie pri priloženom engine; áno pri zvolenom hostovanom API |
| Potrebný účet | Nie | Nie pre web; stránka rozšírenia uvádza iba Premium | Áno | Nie | Áno | Účet Microsoft | Nie | Nie | Áno pre väčšinu funkcií ? | Nie |
| Rozšírenie prehliadača | Y (Chromium, Firefox; Safari netestované) | Iba web; rozšírenie údajne len Premium | Y | Y (Chrome, Firefox, Edge) | Y | Y (Chrome, Edge) | Vstavané | N | Y | N (editory) |
| Google Docs | N | N | Y (doplnok) | P: poznámky k vydaniu spomínajú opravy pre Google Docs [hĺbka neoverená] | Y | N ? | N | N | N ? | N |
| Mobilné zariadenia | N | aplikácia pre iOS | aplikácia pre iOS, ostatné ? | N | Y (klávesnice) | cez aplikácie Microsoftu ? | pravopis operačného systému | N | Y (aplikácie Reverso) | N |
| Desktopové aplikácie | N | aplikácie pre Windows/macOS | to isté | aplikácia pre macOS | Windows/macOS | Word | n/a | CLI | Y | cez editory |
| Rozpoznanie jazyka po odsekoch | Y | Y ? | Y ? | N (iba angličtina) | ? | ? | N | N | ? | P (režim „auto“ vo verzii 18.7.0) |
| Obnova diakritiky | Y (ro, fr, es, pt) | N ? | N ? | N | N ? | N ? | N | N | N ? | N |
| Vlastné regulárne pravidlá | Y | N (Premium má štýlového sprievodcu) | Y (osobný štýlový sprievodca, import CSV) | N ? | N | N | N | Y (YAML, regex) | N | cez konfiguráciu LanguageTool |
| Import slovníkov Hunspell | Y | N | N | N | N | N | Y (inštalovateľné slovníky) | Y | N | N ? |
| Preformulovanie LLM / AI | Voliteľné, iba lokálne, predvolene vypnuté | 3 až 5 denne (zdroje sa líšia) | Neobmedzené parafrázovanie | N (výslovne bez LLM) | 100 promptov mesačne (Free) | Spresnenia vyžadujú Microsoft 365 | N | N | Y | N |
| Open source | Y (Apache-2.0) | Engine Y; rozšírenie N | to isté | Y (Apache-2.0) | N | N | Y (prehliadače) | Y (MIT) | N | Y |
| Cena | Zadarmo | Zadarmo (obmedzené) | Pozri 3.1 | Zadarmo | Zadarmo; Pro pozri 3.4 | Základ zadarmo; spresnenia vyžadujú M365 | Zadarmo | Zadarmo | Pozri 3.8 | Zadarmo |

## 3. Zistenia podľa produktov

### 3.1 LanguageTool (bezplatný a Premium)

Model behu: predvolene cloud. Záznam v Chrome Web Store (verzia 11.5.0, aktualizované 21. októbra 2026, približne 2 000 000 používateľov, hodnotenie 3,3) uvádza, že text sa predvolene odosiela na languagetool.org šifrovaným spojením a že vývojár priznáva zber osobnej komunikácie, obsahu webov a aktivity používateľa. Zdroj: https://chromewebstore.google.com/detail/ai-grammar-checker-paraph/oldceeleldhonbafppcapldpdifcinji (prístup 2026-11-18). Vlastný server je možný a rozšírenie naň možno nasmerovať, ale recenzia tretej strany tvrdí, že vlastný server obsahuje len základné pravidlá **[tretia strana, https://hackceleration.com/labs/switch/languagetool]**.

Aké dáta odchádzajú: zásady ochrany osobných údajov (https://languagetool.org/legal/privacy, prístup 2026-11-18) uvádzajú, že spracúvajú zadaný text a metadáta, ako je IP adresa, ID používateľa a zdrojová URL, že rozšírenia prehliadača môžu zbierať obsah a metadáta z navštívených webov počas relácie, že doba uchovávania je „obchodne primeraná doba“ bez udania konkrétneho obdobia a že na weboch výrobcu sa používajú nástroje na prehrávanie relácií a analytiku. Uvádzajú aj, že vstupy používateľov LanguageTool sa nepoužívajú na trénovanie modelov výrobcu. Zásady nespomínajú uloženie dát v EÚ a odkazujú na záruky prenosu pri spracúvaní mimo EHP.

Dôležitý a nevyriešený rozpor ohľadom prístupu k rozšíreniu: oficiálny článok pomocníka uvádza, že rozšírenie prehliadača je teraz dostupné iba predplatiteľom Premium a že bezplatní používatelia si ponechávajú webovú kontrolu gramatiky a nástroj na parafrázovanie (https://help.languagetool.org/hc/en-us/articles/39254502438551). Text v Chrome Web Store získaný v ten istý deň hovorí „Na používanie tohto rozšírenia nie je potrebný žiadny účet“. Recenzia tretej strany tvrdí, že rozšírenie sa v roku 2026 stalo iba Premium, bez presného dátumu **[tretia strana]**. Autor ERATA by to mal overiť inštaláciou aktuálneho rozšírenia, pretože ide o najpriaznivejší trhový fakt pre bezplatnú lokálnu alternatívu.

Limity znakov, všetky rozporné **[neoverené]**: stránka Premium získaná na https://languagetool.org/premium uvádza 2 000 znakov na pole (zadarmo) a 150 000 (Premium); oficiálny článok pomocníka uvádza 10 000 a 100 000 (https://help.languagetool.org/en/articles/307894-what-is-the-difference-between-the-free-version-of-languagetool-and-languagetool-premium); záznam na stiahnutie softvéru uvádza 10 000 a 40 000 (https://www.majorgeeks.com/files/details/languagetool.html); agregátor uvádza 20 000 a 150 000 **[tretia strana]**. Pravdepodobným vysvetlením je, že limity sa líšia podľa povrchu (web, rozšírenie, API) a v čase sa menili, ale to sa nepotvrdilo.

Cena: oficiálne ceny sa nepodarilo načítať. Agregátory uvádzajú 69,90 USD ročne a 24,90 USD mesačne **[tretia strana]**, iný uvádza 4,99 USD mesačne **[tretia strana]**; záznam na stiahnutie uvádza 69,90 USD ročne (majorgeeks, vyššie). Necitujte cenu bez kontroly živej stránky.

Jazyky a hĺbka: výrobca uvádza 30 a viac jazykov, pričom rozšírené kontroly Premium pokrývajú angličtinu, nemčinu, francúzštinu, španielčinu, holandčinu, poľštinu a portugalčinu (https://languagetool.org/premium). Jeho článok o podpore jazykov (zverejnený 13. júna 2025, revidovaný 10. marca 2026) uvádza taliančinu a rumunčinu len ako „tiež podporované“ a hovorí, že preformulovanie ich nepokrýva (https://languagetool.org/insights/post/product-languages-supported/). Maďarčina tam spomenutá nie je a v jazykovej tabuľke projektu tiež nie je. Táto tabuľka (https://dev.languagetool.org/languages, LanguageTool 6.6, marec 2025) uvádza počty XML pravidiel: rumunčina 457, taliančina 141, nemčina 5 224, francúzština 6 984, španielčina 1 644, portugalčina 2 919, angličtina 6 074, a pre rumunčinu aj taliančinu ukazuje žiadne zmeny pravidiel za posledných šesť mesiacov (jeho stĺpec „Activity“; samotná stránka štítok „inactive“ nepoužíva). Ide o štatistiky projektu výrobcu, nie o miery kvality, ale ukazujú rozsah rozdielu oproti 269 jazykovo špecifickým objektom pravidiel ERATA pre všetkých 27 jazykov dohromady. Aj pri rumunčine, kde LanguageTool údajne stagnuje, je jeho počet 457 pravidiel ďaleko nad 18 objektmi pravidiel ERATA, takže výhoda ERATA v rumunčine spočíva v cielených pravidlách a diakritike, nie v počte.

Platformy: doplnky prehliadačov pre Chrome, Edge, Firefox, Opera, Safari; doplnky pre e-mail (Gmail, Outlook beta, Apple Mail, Thunderbird); Google Docs, Word, Pages, LibreOffice; aplikácie pre Windows, macOS a iOS (https://languagetool.org/premium).

Aktivita projektu: záznam rozšírenia uvádza verziu 11.5.0 z 21. októbra 2026 (odkaz na obchod vyššie). Pri open-source engine stránka plánu vývojárov hovorí, že posledné číslované vydanie, ktoré uvádza, je 6.6 (27. marca 2025) a že odvtedy projekt používa denné snapshoty bez nových číslovaných súborov ZIP (https://dev.languagetool.org/roadmap). Poznámky k vydaniu LTeX+ však odkazujú na priložený LanguageTool 6.7 (október 2025) a 6.8 (jún 2026) (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html), takže engine je zjavne stále živý. Rozpor medzi stránkami je označený **[neoverené]**.

Prístupnosť: nenašlo sa žiadne vyhlásenie o prístupnosti ani tvrdenie o zhode **[neoverené]**.

### 3.2 Harper

Model behu: úplne lokálny; web uvádza, že kontrola beží na zariadení, bez telemetrie, bez LLM, a že dáta zariadenie nikdy neopúšťajú (https://writewithharper.com/). Záznam v obchode Chrome hovorí, že vývojár nebude dáta zbierať ani používať; povolenia vo Firefoxe sú karty a dáta všetkých webov (https://addons.mozilla.org/en-GB/firefox/addon/private-grammar-checker-harper).

Jazyky: iba angličtina (americká, britská, kanadská, austrálska, indická); ostatné jazyky sú opísané ako budúci cieľ. Harper preto nenavrhuje nič pre ro/fr/es/pt/de/it/hu. Počet pravidiel: nezverejnený (uvádza to https://www.everydev.ai/tools/harper) **[neoverené]**.

Limity: žiadny uvedený limit znakov; výrobca tvrdí návrhy pod 10 ms.

Cena: zadarmo, Apache-2.0.

Platformy: desktopová aplikácia pre macOS, rozšírenia pre Chrome, Edge a Firefox, VS Code, Obsidian, Neovim, Zed, WordPress, konfigurácie pre Emacs/Helix/Sublime, jazykový server, knižnica JavaScript a crate pre Rust (https://writewithharper.com/). Poznámky k vydaniu v3.1.0 spomínajú spracovanie Google Docs a vylepšenia WordPress Gutenberg (https://newreleases.io/project/github/Automattic/harper/release/v3.1.0), takže Google Docs je pravdepodobne podporovaný cez rozšírenie, ale žiadna stránka výrobcu to nepotvrdzuje **[neoverené]**.

Aktivita: verzia 3.2.0 v Chrome Web Store a v záznamoch Firefoxu, aktualizované 13. novembra 2026, približne 30 000 používateľov Chrome a 6 242 používateľov Firefoxu (odkazy vyššie a https://chromewebstore.google.com/detail/private-grammar-checking/lodbfhdipoipcjmlebjbgmmgekckhpfb). Veľmi aktívny.

Prístupnosť: nič sa nenašlo **[neoverené]**.

### 3.3 Grammarly (zadarmo)

Model behu: cloud. Vlastné bezpečnostné FAQ Grammarly uvádza, že dáta sa spracúvajú na serveroch AWS v Spojených štátoch, sú šifrované pri prenose aj v pokoji, že anonymizované a agregované vzorky obsahu používateľov môžu byť použité na zlepšovanie služieb, ak sa používateľ neodhlási, a že prompty generatívnej AI putujú k poskytovateľom veľkých jazykových modelov, ktorí obsah nesmú použiť na trénovanie (https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ).

Jazyky: spoločnosť 10. septembra 2025 oznámila viacjazyčnú gramatiku a pravopis pre španielčinu, francúzštinu, nemčinu, portugalčinu a taliančinu (https://www.grammarly.com/blog/product/multilingual-support-launch/) a 11. marca 2026 rozšírila gramatiku a pravopis v reálnom čase na 22 jazykov vrátane maďarčiny a rumunčiny ako beta, ktorá ponúka iba opravy, pričom zrozumiteľnosť a tón majú nasledovať (https://www.grammarly.com/blog/product/multilingual-support-in-additional-languages/). Článok uvádza, že kvalita sa stále dopracúva. Hĺbka pre ro a hu je preto nepreukázaná a pravdepodobne menšia ako pre angličtinu.

Limity bezplatného plánu: 100 AI promptov mesačne, základná gramatika a pravopis, detekcia tónu bez zmeny tónu, žiadne prepisy celých viet ani kontrola plagiátov **[tretia strana: https://eesel.ai/blog/grammarly-pricing, 9. júna 2026 a https://costbench.com/software/ai-writing-tools/grammarly/free-plan]**. Pro stojí 12 USD za člena mesačne pri ročnej fakturácii (144 USD vopred) alebo 30 USD mesačne pri mesačnej fakturácii **[tretia strana]**. Limity znakov: žiadne sa nenašli **[neoverené]**.

Platformy: rozšírenie prehliadača, desktopové aplikácie pre Windows a Mac, klávesnice pre iOS a Android, Google Docs (materiály agregátorov a výrobcu; tvrdenie o klávesnici z https://costbench.com vyššie **[tretia strana]**).

Aktivita: spustenie nových jazykov v septembri 2025 a marci 2026, teda veľmi aktívny. Prístupnosť: žiadne vyhlásenie sa nekontrolovalo **[neoverené]**.

### 3.4 Microsoft Editor

Model behu: cloud pre gramatiku. Stránka podpory Microsoftu uvádza, že v Edge sa napísaný text na pravopis a gramatiku odosiela do cloudovej služby Microsoftu, ktorá ho neukladá a po spracovaní maže, že predikcia textu ukladá napísané znaky do vyrovnávacej pamäte až na 30 dní, ak je zapnutá, a že pravopis „Basic“ v Edge beží iba na zariadení (https://support.microsoft.com/en-au/office/welcome-to-the-microsoft-editor-browser-extension-9a5ee6c4-f6b7-4b26-bbca-cd38a8b44d6a). Rozšírenie vyžaduje účet Microsoft.

Jazyky: viac ako 20. Podľa tabuľky dostupnosti Microsoftu majú z ôsmich pôvodne cielených jazykov (ro, en, fr, es, pt, de, it, hu) angličtina, francúzština, španielčina, portugalčina (oba varianty), nemčina, taliančina a maďarčina pravopis, gramatiku aj spresnenia, zatiaľ čo rumunčina má iba pravopis (https://support.microsoft.com/en-au/word/editor-s-spelling-grammar-and-refinement-availability-by-language). Z toho vyplýva, že Microsoft Editor je medzi skúmanými nástrojmi najsilnejším etablovaným riešením pre maďarčinu a slabší než cielené pravidlá ERATA pre rumunskú gramatiku.

Zadarmo versus platené: zadarmo dáva základný pravopis a gramatiku; spresnenia (zrozumiteľnosť, stručnosť, formálnosť, slovná zásoba) vyžadujú Microsoft 365 (https://support.microsoft.com/office/microsoft-editor-checks-grammar-and-more-in-documents-mail-and-the-web-91ecbe1b-d021-4e9e-a82e-abc4cd7163d7). Limity znakov: nenašli sa **[neoverené]**. Platformy: Edge vstavaný, rozšírenia pre Chrome a Edge, Word pre web, Word pre Windows, Outlook na webe. Aktivita a vyhlásenie o prístupnosti: neoverené; produkty Microsoftu vo všeobecnosti zverejňujú správy o zhode s prístupnosťou, ale žiadna nebola získaná **[neoverené]**.

### 3.5 Natívna kontrola pravopisu v Chrome a Firefoxe (Hunspell)

Chrome má základnú kontrolu pravopisu poskytovanú prehliadačom alebo operačným systémom, ktorá neposiela text Googlu, a „rozšírenú“ kontrolu, ktorá posiela Googlu text napísaný v prehliadači (https://support.google.com/chrome/answer/12027911). Firefox podčiarkuje neznáme slová vo viacriadkových textových poliach pomocou nainštalovaných slovníkov, umožňuje používateľom pridávať slovníky a zapnúť ich niekoľko naraz a poznamenáva, že niektoré jazyky z licenčných dôvodov žiadny slovník nedodávajú (https://support.mozilla.org/fi/kb/how-do-i-use-firefox-spell-checker). Ani jeden gramatiku nekontroluje. Jazyky a pokrytie platforiem sa riadia slovníkmi prehliadača a OS; stránka Chrome jazyky neuvádza **[neoverené]**. Oba sú zadarmo a lokálne (základný režim) a sú základňou, ktorú musí ERATA v kvalite pravopisu prekonať. Či vlastný engine Hunspell v ERATA dosahuje kvalitu natívnych návrhov, tu nebolo merané.

### 3.6 Vale

Vale je príkazový linter prózy pod licenciou MIT pre Windows, macOS a Linux, postavený na súboroch štýlov YAML, ktoré môžu používať regulárne výrazy (https://docs.vale.sh). Nevykonáva všeobecnú kontrolu gramatiky a sám žiadne rady nedáva. Podporuje neanglické slovníky Hunspell cez vlastné pravidlo `spelling`, s uvedeným obmedzením, že direktívy `MAP`, `KEY` a `PHONE` sa pre návrhy nečítajú (https://docs.vale.sh/guides/hunspell). Verzia 3.22.0 je na sledovači vydaní uvedená s dátumom len ako „pred 2 mesiacmi“, teda zhruba september 2026 **[tretia strana; presný dátum neoverený: https://newreleases.io/project/github/vale-cli/vale/release/v3.22.0]**. Lokálny, dáta neopúšťajú stroj. Žiadne GUI a žiadna integrácia do prehliadača. Žiadny limit znakov sa nenašiel. Prístupnosť sa v rovnakom zmysle neuplatňuje; nekontrolované.

### 3.7 LTeX a LTeX+ (ltex-ls-plus)

LTeX+ je jazykový server a rozšírenie VS Code, ktoré aplikuje LanguageTool na LaTeX, Markdown, Typst, AsciiDoc, Org, Quarto, reStructuredText a ďalšie značkovacie jazyky, v približne 40 jazykoch vrátane de, fr, es, pt, it a ďalších (https://ltex-plus.github.io/ltex-plus/supported-languages.html). Maďarčina a rumunčina neboli menované v čitateľnej časti stránky **[neoverené]**. Posledné vydanie 18.7.0 z 13. júna 2026, s priloženým LanguageTool 6.8 a inkrementálnou rekontrolou odsekov; 18.7.1 je uvedená ako nadchádzajúca (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html). Môže bežať proti priloženému kontrolórovi alebo serveru LanguageTool a môže prijímať prihlasovacie údaje LanguageTool Premium, takže či dáta opúšťajú stroj, závisí od konfigurácie; oficiálne stránky správanie offline výslovne neuvádzali **[neoverené]**. Pôvodný projekt LTeX sa opisuje ako nástupca opusteného rozšírenia a jeho web ukazuje staršie čísla verzií; dátum jeho posledného vydania sa nepodarilo zistiť **[neoverené]**. Platformy: VS Code, Emacs, Neovim, Sublime, Helix a ľubovoľný klient LSP (https://ltex-plus.github.io/ltex-plus/installation-usage.html). Nie je to nástroj pre prehliadač, takže s ERATA sa prekrýva len zdieľaným používaním offline enginu.

### 3.8 Ginger a Reverso

Kontrola gramatiky Reverso je uvádzaná ako pokrývajúca angličtinu, španielčinu, francúzštinu a taliančinu (preklad 28 jazykov), s bezplatnými aplikáciami pre Mac, Windows, iOS a Android a rozšíreniami pre Chrome, Edge a Firefox; bezplatná verzia obmedzuje dĺžku textu a objem dokumentov bez zverejnených čísel na použitej stránke; skontrolované 13. septembra 2026 **[tretia strana: https://tooldirectory.ai/tools/reverso]**. Pokiaľ možno usudzovať, je cloudová; žiadne zásady ochrany osobných údajov neboli čítané **[neoverené]**. Ani rumunčina, ani maďarčina, ani nemčina, ani portugalčina nie sú pri kontrole gramatiky Reverso v tomto zdroji uvedené.

Ginger: záznam v Chrome uvádza, že preklad pokrýva 40 a viac jazykov a že Ginger „neukladá žiadne osobné údaje“ (https://chrome.google.com/webstore/detail/ginger-ai-grammar-spell-c/kdfieneakcjfaiglcfcgkidlkmlijjnh/reviews). Agregátor uvádza Premium za 13,99 USD mesačne a bezplatný plán s dennou hranicou opráv nezverejnenej veľkosti **[tretia strana: https://toolradar.com/tools/ginger-software/pricing]**. Jazyky gramatiky Ginger sa nepodarilo zistiť **[neoverené]**, rovnako ako dátum jeho posledného vydania.

## 4. Jazyková hĺbka pre osem pôvodne cielených jazykov

| Jazyk | ERATA 0.5 | LanguageTool | Harper | Grammarly | Microsoft Editor | Natívny prehliadač | LTeX+ |
|---|---|---|---|---|---|---|---|
| ro | Priložený Hunspell (približne 181 tis. položiek slovníka), 18 objektov pravidiel, obnova diakritiky | 457 XML pravidiel, žiadne zmeny pravidiel za 6 mesiacov (snímka 6.6); nie je v preformulovaní | N | Beta, iba opravy (marec 2026) | Iba pravopis | Pravopis, ak je nainštalovaný slovník | Zahrnuté cez LanguageTool, hĺbka ako LT |
| en | Priložené US a GB (približne 50 tis. položiek v súbore US), 5 objektov pravidiel | 6 074 XML pravidiel plus 686 dvojíc zámen (LT 6.6) | Áno, hlboký a rýchly, počet nezverejnený | Áno, najsilnejší | Áno | Pravopis | Áno |
| fr | Priložený (približne 85 tis. položiek), 5 objektov pravidiel, pravidlá medzier, diakritika | 6 984 XML pravidiel | N | Áno (od septembra 2025) | Áno | Pravopis | Áno |
| es | Priložený (približne 58 tis. položiek), 3 objekty pravidiel, prevrátené znaky, diakritika | 1 644 XML pravidiel | N | Áno | Áno | Pravopis | Áno |
| pt | Priložený (najväčší slovník, približne 312 tis. položiek; BR a PT), 2 objekty pravidiel | 2 919 XML pravidiel, veľmi aktívny | N | Áno | Áno (BR a PT) | Pravopis | Áno |
| de | Priložený (približne 258 tis. položiek, GPL), 13 objektov pravidiel | 5 224 XML pravidiel | N | Áno | Áno | Pravopis | Áno |
| it | Priložený (približne 95 tis. položiek, GPL), 11 objektov pravidiel | 141 XML pravidiel, žiadne zmeny pravidiel za 6 mesiacov (snímka 6.6) | N | Áno | Áno | Pravopis | Áno |
| hu | Priložený (približne 98 tis. položiek, zvolená MPL-2.0), 12 objektov pravidiel; zahrnuté rozpoznanie jazyka; nehodnotené na reálnych textoch | Nie je v jazykovej tabuľke | N | Beta, iba opravy | Pravopis, gramatika, spresnenia | Pravopis, ak je nainštalovaný slovník | Nepotvrdené |

Veľkosti slovníkov ERATA sú počty riadkov súborov `.dic` a nie sú mierou správnosti. Ostatných 19 jazykov (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy, eo, la) sa tu neporovnáva: boli mimo pôvodného rozsahu a pokrytie konkurentov pre ne nebolo skúmané. Počty konkurentov sú vlastnou štatistikou projektu pre snapshot z roku 2025 (oddiel 3.1).

## 5. Kde ERATA prehráva

Najslabším miestom ERATA je hrubé gramatické pokrytie. S približne 270 ručne písanými objektmi pravidiel rozloženými na 27 jazykov (od 2 do 18 na jazyk a len 2 až 5 v en, es, fr a pt) sa nemôže vyrovnať enginom s tisícmi pravidiel na hlavný jazyk a jej vlastné README pripúšťa, že má menej gramatických pravidiel než zavedené kontrolóry. Aj v angličtine, kde je jej sada pravidiel (päť objektov pravidiel) v pomere k trhu najtenšia, čelí Harperu, bezplatnému lokálnemu konkurentovi s veľmi aktívnym vývojom, a Grammarly. Jazyky pridané vo verziách 0.4.0 a 0.5.0 sú pokryté väčšinou slovníkovým pravopisom a niekoľkými typografickými a gramatickými kontrolami a tri z nich (krymská tatarčina, rusínčina, rómčina) len čiastočnými zoznamami slov s kontrolou pravopisu predvolene vypnutou; Microsoft Editor a beta Grammarly pokrývajú niekoľko týchto jazykov a maďarčinu s oveľa väčšou hĺbkou.

Pokiaľ ide o AI a štýl, ERATA ponúka len dve štýlistické pravidlá, skóre čitateľnosti podobné Fleschovmu a voliteľné preformulovanie, ktoré si používateľ musí zapojiť na model na localhoste. Grammarly, LanguageTool Premium a Microsoft 365 Editor ponúkajú zrozumiteľnosť, tón, stručnosť a prepis jedným kliknutím priamo v kontrolóre bez nastavovania. Cesta preformulovania v ERATA vyžaduje, aby používateľ prevádzkoval vlastný inferenčný engine, čo je skutočná prekážka pre netechnické publikum, ktoré by inak nástroj orientovaný na súkromie ocenilo.

Štatistická vrstva chýba. Hľadanie v zdrojovom kóde logiky n-gramov, frekvencií alebo dvojíc zámen nič nenašlo. LanguageTool uvádza dáta dvojíc zámen (686 dvojíc pre angličtinu v snapshote z roku 2025), ktoré zachytia chyby v skutočných slovách, napríklad there/their, ktoré Hunspell nevidí a ktoré regulárne pravidlá pokrývajú len pri ručne vybraných frázach. ERATA tiež nemá žiadne radenie návrhov pravopisu podľa frekvencie slov, takže poradie návrhov závisí len od heuristík ceny úprav a jej úspešnosť na prvej pozícii nebola voči natívnym kontrolórom pravopisu prehliadačov meraná.

Chýba učenie z kontextu. Grammarly a ďalšie sa prispôsobujú prijatým a ignorovaným návrhom používateľa, doménovej slovnej zásobe a tímovým štýlovým príručkám. ERATA má osobný slovník a vlastné regulárne pravidlá, čo je ručné. Premium LanguageTool ponúka osobného štýlového sprievodcu s importom CSV; ERATA má editor regulárnych pravidiel, ale nič, čo by sa podobalo zdieľanej tímovej konfigurácii.

Pokrytie povrchov je úzke. Chýba podpora Google Docs (editor na canvase, ako README priznáva), podpora mobilných zariadení, desktopová alebo systémová integrácia a doplnok pre Word, Outlook či e-mail. Safari je netestované a automatizované testy bežia len na Chromiu. Stav distribúcie v obchodoch s rozšíreniami nie je v repozitári zdokumentovaný, takže dohľadateľnosť, automatické aktualizácie a schvaľovanie obchodom sú otvorené otázky.

Existuje aj medzera v dôkazoch. Údaje o presnosti, úplnosti a falošných poplachoch existujú len pre hodnotiace sady písané autorom (`npm run eval`), nie pre nezávislý korpus, nenašiel sa žiadny externý audit prístupnosti a projekt je niekoľko dní starý (prvé vydania z 18. novembra 2026), takže nemá používateľskú základňu, históriu hlásení ani záznam o údržbe, čo má význam pri nástrojoch, na ktoré sa používatelia spoliehajú každý deň. Všetky preklady rozhrania a dokumentácie okrem ôsmich základných jazykov sú neoverené strojové preklady a 30 priložených slovníkov sú dáta tretích strán pod vlastnými licenciami, niekoľko iba GPL, čo musí dodržať každý, kto ich znova použije; balík rozšírenia má približne 37 MB zazipovaný.

## 6. Kde ERATA víťazí

Najsilnejším argumentom ERATA je architektonické súkromie. Nemá server, účet, telemetriu ani sieťové povolenie okrem voliteľného, predvolene vypnutého koncového bodu preformulovania na localhoste (PRIVACY.md). LanguageTool, Grammarly aj Microsoft Editor posielajú text do cloudov výrobcov a zásady LanguageTool priznávajú zber obsahu a metadát na úrovni rozšírenia, prehrávanie relácií a analytiku a nešpecifikovanú dobu uchovávania. Túto vlastnosť spĺňajú len Harper a Vale, pričom Harper pokrýva len angličtinu a Vale je nástroj pre vývojárov.

Druhou výhodou je kombinácia jazykov s prevádzkou offline. Medzi lokálnymi nástrojmi pokrýva Harper len angličtinu; natívna kontrola pravopisu v prehliadačoch pokrýva pravopis v mnohých jazykoch bez gramatiky; Vale vyžaduje nastavenie. ERATA je jediný skúmaný produkt, ktorý v rozšírení prehliadača ponúka lokálny pravopis plus cielené pravidlá pre rumunčinu, francúzštinu, španielčinu, portugalčinu a angličtinu a lokálny slovníkový pravopis spolu pre 27 jazykov. Pre rumunčinu osobitne platí, že stránka projektu LanguageTool pre tento jazyk neukazuje nedávne zmeny pravidiel a Microsoft Editor ponúka len pravopis, takže vyhradené pravidlá ERATA (cedilla versus čiarka pod písmenom, „să/sa“, „într-un“, „între 5 și 10“, čiarky pred „dar/însă“, pleonazmy, klitiká, „iar/i-ar“) oslovujú niku, ktorú etablovaní hráči obsluhujú slabo. Obnova diakritiky pre ro, fr, es a pt je funkcia, ktorú žiadny z ďalších produktov zdokumentovaných v tejto štúdii neinzeruje, hoci neprítomnosť nebola vyčerpávajúco overená pri každom konkurentovi.

Po tretie, ERATA je zbavená cenových a limitných turbulencií okolo LanguageTool, ktorého vlastné stránky sa v limitoch zadarmo rozchádzajú od 2 000 do 20 000 znakov a ktorého rozšírenie teraz možno vyžaduje predplatné. ERATA nemá vo svojom používateľskom návrhu žiadny strop, ale skript na pozadí skracuje kontrolovaný text na 80 000 znakov (extension/background.js), čo je stále ďaleko nad limitmi LanguageTool Free a porovnateľné s LanguageTool Premium, a výkon pri veľkých textoch nebol testovaný. Po štvrté, rozšíriteľnosť je neobvyklá: používatelia môžu importovať ľubovoľný slovník Hunspell, písať regulárne pravidlá, nastavovať prepínače pre jednotlivé weby a importovať či exportovať nastavenia, čo je kombinácia, ktorú inak nájdeme len vo Vale, ktorý nemá používateľské rozhranie v prehliadači. Po piate, prístupné značky (vlnovité, plné, čiarkované, bodkované podčiarknutie) a nenápadné prekrytie, ktoré nemení DOM stránky, sú výslovnými cieľmi návrhu; žiadne tvrdenie konkurentov o prístupnosti sa nenašlo, ale prístupnosť samotnej ERATA nebola nezávisle auditovaná. A napokon licencia MIT pre kód (priložené slovníky si ponechávajú vlastné licencie) a zdokumentovaný clean-room proces uľahčujú opätovné použitie vo verejnom sektore, napríklad pri kontrolách verejného obstarávania, kde cloudové gramatické služby nie sú povolené.

## 7. Prioritizované medzery na uzavretie (najviac 15)

Škála náročnosti: S sú dni, M týždne, L mesiace. Poradie odráža vplyv na deklarovaný sľub produktu (lokálny, viacjazyčný, hlboká rumunčina) a na dôveryhodnosť.

1. Vytvoriť hodnotiaci korpus a zverejniť presnosť, úplnosť a mieru falošných poplachov podľa jazyka (najprv ro, en, fr, es, pt), vrátane porovnania so základnou úrovňou iba s Hunspell. Bez toho je každé vyššie uvedené tvrdenie nemerané. Náročnosť M.
2. Rozšíriť pokrytie gramatickými pravidlami v cieľových jazykoch, počnúc najčastejšími skutočnými chybami v ro, potom en, fr, es, pt, výhradne z pôvodných zdrojov (korpusový výskum, oficiálne pravopisné príručky, gramatické príručky). Náročnosť L, priebežne.
3. Pridať štatistickú vrstvu pre chyby v skutočných slovách: dvojice zámen a kompaktný model n-gramov alebo frekvencie slov pre každý jazyk, vytvorený z voľne licencovaných korpusov, a frekvenciu slov využiť na radenie návrhov pravopisu. Náročnosť L.
4. Maďarčina: hotovo vo verzii 0.5.0 (priložený slovník, rozpoznanie jazyka a balík pravidiel s 12 objektmi pravidiel); zostáva hodnotenie na reálnych textoch. Náročnosť S.
5. Nemčina a taliančina: slovníky priložené pod licenciami GPL a balíky pravidiel rozšírené vo verzii 0.5.0 na 13 a 11 objektov pravidiel; zostáva hodnotenie a ďalšie pravidlá. Náročnosť M.
6. Podpora Google Docs, napríklad cez export textu dokumentu alebo režim prístupného DOM, ak je k dispozícii, overená voči tomu, ako ju rieši Harper (jeho mechanizmus tu nie je overený). Náročnosť L.
7. Mobilné zariadenia: posúdiť podporu rozšírení vo Firefoxe pre Android a zostavenie pre Safari na iOS; spustiť a zdokumentovať cestu cez Safari, ktorá je teraz označená ako netestovaná. Náročnosť M až L.
8. Kontroly štýlu a zrozumiteľnosti, ktoré nepotrebujú AI: trpný rod, rozvláčnosť, nominalizácia, varianty dĺžky vety podľa jazyka, opakované začiatky viet, zoznamy inkluzívneho jazyka ako voliteľné balíky. Náročnosť M.
9. Uľahčiť voliteľné lokálne preformulovanie LLM: sprievodca nastavením pre bežné lokálne bežiace prostredia, šablóny promptov podľa jazyka a voliteľný model v prehliadači, aby server na localhoste nebol povinný. Náročnosť M až L.
10. Učenie z kontextu, ktoré zostáva lokálne: pamätať si prijaté a ignorované návrhy podľa webu a poľa, ponúkať pridanie častých neznámych slov do osobného slovníka a sady pravidiel podľa domény. Náročnosť M.
11. Zdieľateľné balíky pravidiel a tímová konfigurácia: podpísaný, verzovaný importný formát pre vlastné pravidlá a slovníky, funkčne porovnateľný so štýlmi Vale alebo so štýlovým sprievodcom s importom CSV, plus nasadenie spravovanými politikami pre organizácie. Náročnosť M.
12. Automatizácia testov vo viacerých prehliadačoch pre Firefox a podľa možnosti Safari v CI a regresná sada z hodnotiaceho korpusu. Náročnosť S až M.
13. Nezávislá revízia prístupnosti (oznamovanie problémov čítačkou obrazovky, oprava iba z klávesnice, kontrast značiek, režim vysokého kontrastu) a zverejnenie vyhlásenia o zhode. Náročnosť S až M.
14. Distribúcia v obchodoch a signály dôvery: zverejniť v Chrome Web Store, Edge Add-ons a Firefox Add-ons, s reprodukovateľnými zostaveniami a verejným rytmom zoznamu zmien. Náročnosť S.
15. Voliteľné rozhranie jazykového servera alebo príkazového riadka, ktoré využije jadro enginu, aby mohlo slúžiť editorom a dokumentačným reťazcom, teda oblasti, kde sú LTeX+ a Vale zavedené. Náročnosť M.

## 8. Položky, ktoré nebolo možné overiť

Aktuálne ceny LanguageTool Premium a Grammarly Pro; správne limity znakov LanguageTool pre bezplatnú verziu a Premium; či rozšírenie prehliadača LanguageTool stále funguje bez predplatného; počet pravidiel Harperu a jeho presná podpora Google Docs; počty pravidiel LanguageTool pre rok 2026; dátum Vale 3.22.0 a posledných vydaní Ginger a Reverso; akékoľvek vyhlásenia konkurentov o prístupnosti; jazyky gramatiky a podmienky ochrany súkromia pri Reverso a Ginger; či LTeX+ kontroluje maďarčinu a rumunčinu a ako sa správa úplne offline; a vlastná kvalita návrhov ERATA, miera falošných poplachov a jej správanie na 27 priložených slovníkoch nad rámec autorových vlastných hodnotiacich sád.
