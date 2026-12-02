# ERATA 0.5 versus alternativy: adverzní srovnání

[English](../../COMPARISON.md) · [Română](../ro/COMPARISON.md) · [Français](../fr/COMPARISON.md) · [Italiano](../it/COMPARISON.md) · [Español](../es/COMPARISON.md) · [Português](../pt/COMPARISON.md) · [Deutsch](../de/COMPARISON.md) · [Magyar](../hu/COMPARISON.md) · [Українська](../uk/COMPARISON.md) · [Türkçe](../tr/COMPARISON.md) · [Qırımtatarca](../crh/COMPARISON.md) · [Русский](../ru/COMPARISON.md) · [Српски](../sr/COMPARISON.md) · [Slovenčina](../sk/COMPARISON.md) · [Български](../bg/COMPARISON.md) · [Hrvatski](../hr/COMPARISON.md) · [Ελληνικά](../el/COMPARISON.md) · [ייִדיש](../yi/COMPARISON.md) · **Čeština** · [Polski](../pl/COMPARISON.md) · [Հայերեն](../hy/COMPARISON.md) · [Русиньскый](../rue/COMPARISON.md) · [Shqip](../sq/COMPARISON.md) · [Македонски](../mk/COMPARISON.md) · [Romani](../rmy/COMPARISON.md) · [Esperanto](../eo/COMPARISON.md) · [Latina](../la/COMPARISON.md)

Verze: 0.5.1 · Poslední aktualizace: 28. listopadu 2026

Připraveno 18. listopadu 2026 pro ERATA 0.3 a aktualizováno 28. listopadu 2026 pro ERATA 0.5.0: aktualizována byla pouze tvrzení o ERATA, zatímco fakta o konkurentech jsou ta, která byla shromážděna 2026-11-18, a nebyla znovu ověřována. Ke všem webovým zdrojům se přistupovalo 2026-11-18 a byly použity pouze veřejné stránky produktů, dokumentace, ceníky, zásady ochrany osobních údajů a záznamy v obchodech s rozšířeními. Nebyl otevřen žádný zdrojový kód ani soubory pravidel LanguageTool (omezení clean-room, viz CLEANROOM.md). Kde bylo možné fakt najít pouze u agregátoru třetí strany, je označen **[třetí strana]**; kde se zdroje rozcházejí nebo nebylo nalezeno nic, je označen **[neověřeno]**. Údaje o ERATA pocházejí z přepočtu repozitáře v `chiuta/ERATA` a tam, kde je to uvedeno, jsou přibližné.

## 1. Metoda a výhrady

Vlastní čísla ERATA byla změřena lokálně 28. listopadu 2026 (verze 0.5.0): `src/core/rules/` registruje 269 jazykově specifických objektů pravidel pro 27 jazyků (například ro 18, bg 14, de 13, hu 12, it 11, en 5, fr 5, es 3, pt 2), plus 12 jazykově nezávislých pravidel a 2 stylistická pravidla v `src/core/style.js`. Mnohé z těchto objektů jsou „tabulková pravidla“, která spojují několik regulárních vzorů, takže počet objektů není ani počtem vzorů, ani měřítkem kvality; odhad asi sta kontrol z verze 0.3 tento počet nahrazuje, ale stále není auditován. Přibalené slovníky Hunspell nyní existují pro všech 27 jazyků (`dict/meta.json`; 30 souborů slovníků), ale tři z nich (crh, rmy, rue) jsou částečné seznamy slov s kontrolou pravopisu ve výchozím stavu vypnutou a většina jsou data třetích stran pod vlastními licencemi, několik pouze GPL (`dict/LICENSES.md`). Detektor jazyka pokrývá všech 27 jazyků.

Počty pravidel konkurentů výrobci téměř nikdy nezveřejňují. Jediná veřejná statistika po jazycích, která byla pro engine LanguageTool nalezena, pochází ze stránky dokumentace projektu a popisuje LanguageTool 6.6 (27. března 2025), je tedy stará asi 20 měsíců. Každé číslo konkurentů níže berte jako dolní mez toho, co existuje dnes, a jako momentku, nikoli aktuální počet.

Poznámka ke kvalitě důkazů: limity bezplatné verze a ceny Premium LanguageTool si napříč zdroji odporují (viz oddíl 3.1). Ceny Grammarly, Ginger a Reverso pocházejí většinou z agregátorů třetích stran, protože oficiální ceníky se nástrojům pro výzkum nepodařilo načíst.

## 2. Souhrnná matice

Legenda: Y = ano, N = ne, P = částečně, ? = neověřeno.

| Schopnost | ERATA 0.5 | LanguageTool Free | LanguageTool Premium | Harper | Grammarly Free | Microsoft Editor | Nativní Chrome/Firefox | Vale | Ginger / Reverso | LTeX+ (ltex-ls-plus) |
|---|---|---|---|---|---|---|---|---|---|---|
| Běží zcela lokálně | Y | N ve výchozím stavu (webová kontrola) | N ve výchozím stavu | Y | N | N pro gramatiku; pravopis lokálně jen v režimu Edge „Basic“ | Y pro základní pravopis; N pro „Enhanced“ v Chrome | Y | N | P (možný přibalený engine; hostované API volitelné) [neověřené podrobnosti] |
| Text opouští zařízení | Ne (pouze volitelné přeformulování na localhostu) | Ano, na servery výrobce | Ano | Ne | Ano (AWS, USA) | Ano (cloud Microsoftu) | Ne (základní); Ano (Enhanced v Chrome) | Ne | Ano | Ne při přibaleném enginu; ano při zvoleném hostovaném API |
| Nutný účet | Ne | Ne pro web; stránka rozšíření uvádí pouze Premium | Ano | Ne | Ano | Účet Microsoft | Ne | Ne | Ano pro většinu funkcí ? | Ne |
| Rozšíření prohlížeče | Y (Chromium, Firefox; Safari netestováno) | Pouze web; rozšíření údajně jen Premium | Y | Y (Chrome, Firefox, Edge) | Y | Y (Chrome, Edge) | Vestavěné | N | Y | N (editory) |
| Google Docs | N | N | Y (doplněk) | P: poznámky k vydání zmiňují opravy pro Google Docs [hloubka neověřena] | Y | N ? | N | N | N ? | N |
| Mobilní zařízení | N | aplikace pro iOS | aplikace pro iOS, ostatní ? | N | Y (klávesnice) | přes aplikace Microsoftu ? | pravopis operačního systému | N | Y (aplikace Reverso) | N |
| Desktopové aplikace | N | aplikace pro Windows/macOS | totéž | aplikace pro macOS | Windows/macOS | Word | n/a | CLI | Y | přes editory |
| Rozpoznání jazyka po odstavcích | Y | Y ? | Y ? | N (pouze angličtina) | ? | ? | N | N | ? | P (režim „auto“ ve verzi 18.7.0) |
| Obnova diakritiky | Y (ro, fr, es, pt) | N ? | N ? | N | N ? | N ? | N | N | N ? | N |
| Vlastní regulární pravidla | Y | N (Premium má stylového průvodce) | Y (osobní stylový průvodce, import CSV) | N ? | N | N | N | Y (YAML, regex) | N | přes konfiguraci LanguageTool |
| Import slovníků Hunspell | Y | N | N | N | N | N | Y (instalovatelné slovníky) | Y | N | N ? |
| Přeformulování LLM / AI | Volitelné, pouze lokálně, ve výchozím stavu vypnuté | 3 až 5 denně (zdroje se liší) | Neomezené parafrázování | N (výslovně bez LLM) | 100 promptů měsíčně (Free) | Zpřesnění vyžadují Microsoft 365 | N | N | Y | N |
| Open source | Y (Apache-2.0) | Engine Y; rozšíření N | totéž | Y (Apache-2.0) | N | N | Y (prohlížeče) | Y (MIT) | N | Y |
| Cena | Zdarma | Zdarma (omezeno) | Viz 3.1 | Zdarma | Zdarma; Pro viz 3.4 | Základ zdarma; zpřesnění vyžadují M365 | Zdarma | Zdarma | Viz 3.8 | Zdarma |

## 3. Zjištění podle produktů

### 3.1 LanguageTool (bezplatný a Premium)

Model běhu: ve výchozím stavu cloud. Záznam v Chrome Web Store (verze 11.5.0, aktualizováno 21. října 2026, asi 2 000 000 uživatelů, hodnocení 3,3) uvádí, že text se ve výchozím stavu odesílá na languagetool.org šifrovaným spojením a že vývojář přiznává sběr osobní komunikace, obsahu webů a aktivity uživatele. Zdroj: https://chromewebstore.google.com/detail/ai-grammar-checker-paraph/oldceeleldhonbafppcapldpdifcinji (přístup 2026-11-18). Vlastní server je možný a rozšíření na něj lze nasměrovat, ale recenze třetí strany tvrdí, že vlastní server obsahuje jen základní pravidla **[třetí strana, https://hackceleration.com/labs/switch/languagetool]**.

Jaká data odcházejí: zásady ochrany osobních údajů (https://languagetool.org/legal/privacy, přístup 2026-11-18) uvádějí, že zpracovávají zadaný text a metadata, jako je IP adresa, ID uživatele a zdrojové URL, že rozšíření prohlížeče mohou shromažďovat obsah a metadata z navštívených webů během relace, že doba uchování je „obchodně přiměřená doba“ bez udání konkrétního období a že na webech výrobce se používají nástroje pro přehrávání relací a analytiku. Uvádějí také, že vstupy uživatelů LanguageTool se nepoužívají k trénování modelů výrobce. Zásady nezmiňují uložení dat v EU a odkazují na záruky přenosu při zpracování mimo EHP.

Důležitý a nevyřešený rozpor ohledně přístupu k rozšíření: oficiální článek nápovědy uvádí, že rozšíření prohlížeče je nyní dostupné jen předplatitelům Premium a že bezplatní uživatelé si ponechávají webovou kontrolu gramatiky a nástroj pro parafrázování (https://help.languagetool.org/hc/en-us/articles/39254502438551). Text v Chrome Web Store získaný ve stejný den říká „K používání tohoto rozšíření není potřeba žádný účet“. Recenze třetí strany tvrdí, že rozšíření se v roce 2026 stalo pouze Premium, bez přesného data **[třetí strana]**. Autor ERATA by to měl ověřit instalací aktuálního rozšíření, protože jde o nejpříznivější tržní fakt pro bezplatnou lokální alternativu.

Limity znaků, všechny rozporné **[neověřeno]**: stránka Premium získaná na https://languagetool.org/premium uvádí 2 000 znaků na pole (zdarma) a 150 000 (Premium); oficiální článek nápovědy uvádí 10 000 a 100 000 (https://help.languagetool.org/en/articles/307894-what-is-the-difference-between-the-free-version-of-languagetool-and-languagetool-premium); záznam ke stažení softwaru uvádí 10 000 a 40 000 (https://www.majorgeeks.com/files/details/languagetool.html); agregátor uvádí 20 000 a 150 000 **[třetí strana]**. Pravděpodobným vysvětlením je, že limity se liší podle povrchu (web, rozšíření, API) a v čase se měnily, ale to se nepotvrdilo.

Cena: oficiální ceny se nepodařilo načíst. Agregátory uvádějí 69,90 USD ročně a 24,90 USD měsíčně **[třetí strana]**, jiný uvádí 4,99 USD měsíčně **[třetí strana]**; záznam ke stažení uvádí 69,90 USD ročně (majorgeeks, výše). Nekopírujte cenu, aniž byste zkontrolovali živou stránku.

Jazyky a hloubka: výrobce uvádí 30 a více jazyků, přičemž rozšířené kontroly Premium pokrývají angličtinu, němčinu, francouzštinu, španělštinu, nizozemštinu, polštinu a portugalštinu (https://languagetool.org/premium). Jeho článek o podpoře jazyků (zveřejněn 13. června 2025, revidován 10. března 2026) uvádí italštinu a rumunštinu jen jako „také podporované“ a říká, že přeformulování je nepokrývá (https://languagetool.org/insights/post/product-languages-supported/). Maďarština tam zmíněna není a v jazykové tabulce projektu také není. Tato tabulka (https://dev.languagetool.org/languages, LanguageTool 6.6, březen 2025) uvádí počty XML pravidel: rumunština 457, italština 141, němčina 5 224, francouzština 6 984, španělština 1 644, portugalština 2 919, angličtina 6 074, a pro rumunštinu i italštinu ukazuje žádné změny pravidel za posledních šest měsíců (jeho sloupec „Activity“; samotná stránka štítek „inactive“ nepoužívá). Jde o statistiky projektu výrobce, nikoli o míry kvality, ale ukazují měřítko rozdílu oproti 269 jazykově specifickým objektům pravidel ERATA pro všech 27 jazyků dohromady. Dokonce i u rumunštiny, kde LanguageTool údajně stagnuje, je jeho počet 457 pravidel daleko nad 18 objekty pravidel ERATA, takže výhoda ERATA v rumunštině spočívá v cílených pravidlech a diakritice, nikoli v počtu.

Platformy: doplňky prohlížečů pro Chrome, Edge, Firefox, Opera, Safari; doplňky pro e-mail (Gmail, Outlook beta, Apple Mail, Thunderbird); Google Docs, Word, Pages, LibreOffice; aplikace pro Windows, macOS a iOS (https://languagetool.org/premium).

Aktivita projektu: záznam rozšíření uvádí verzi 11.5.0 z 21. října 2026 (odkaz na obchod výše). U open-source enginu stránka plánu vývojářů říká, že poslední číslované vydání, které uvádí, je 6.6 (27. března 2025) a že od té doby projekt používá denní snapshoty bez nových číslovaných souborů ZIP (https://dev.languagetool.org/roadmap). Poznámky k vydání LTeX+ nicméně odkazují na přibalený LanguageTool 6.7 (říjen 2025) a 6.8 (červen 2026) (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html), takže engine je zjevně stále živý. Rozpor mezi stránkami je označen **[neověřeno]**.

Přístupnost: nebylo nalezeno žádné prohlášení o přístupnosti ani tvrzení o shodě **[neověřeno]**.

### 3.2 Harper

Model běhu: zcela lokální; web uvádí, že kontrola běží na zařízení, bez telemetrie, bez LLM, a že data zařízení nikdy neopouštějí (https://writewithharper.com/). Záznam v obchodě Chrome říká, že vývojář nebude data shromažďovat ani používat; oprávnění ve Firefoxu jsou karty a data všech webů (https://addons.mozilla.org/en-GB/firefox/addon/private-grammar-checker-harper).

Jazyky: pouze angličtina (americká, britská, kanadská, australská, indická); ostatní jazyky jsou popsány jako budoucí cíl. Harper tedy nenabízí nic pro ro/fr/es/pt/de/it/hu. Počet pravidel: nezveřejněn (uvádí to https://www.everydev.ai/tools/harper) **[neověřeno]**.

Limity: žádný uvedený limit znaků; výrobce tvrdí návrhy pod 10 ms.

Cena: zdarma, Apache-2.0.

Platformy: desktopová aplikace pro macOS, rozšíření pro Chrome, Edge a Firefox, VS Code, Obsidian, Neovim, Zed, WordPress, konfigurace pro Emacs/Helix/Sublime, jazykový server, knihovna JavaScript a crate pro Rust (https://writewithharper.com/). Poznámky k vydání v3.1.0 zmiňují zpracování Google Docs a vylepšení WordPress Gutenberg (https://newreleases.io/project/github/Automattic/harper/release/v3.1.0), takže Google Docs je pravděpodobně podporován přes rozšíření, ale žádná stránka výrobce to nepotvrzuje **[neověřeno]**.

Aktivita: verze 3.2.0 v Chrome Web Store a v záznamech Firefoxu, aktualizováno 13. listopadu 2026, asi 30 000 uživatelů Chrome a 6 242 uživatelů Firefoxu (odkazy výše a https://chromewebstore.google.com/detail/private-grammar-checking/lodbfhdipoipcjmlebjbgmmgekckhpfb). Velmi aktivní.

Přístupnost: nic nenalezeno **[neověřeno]**.

### 3.3 Grammarly (zdarma)

Model běhu: cloud. Vlastní bezpečnostní FAQ Grammarly uvádí, že data se zpracovávají na serverech AWS ve Spojených státech, jsou šifrována při přenosu i v klidu, že anonymizované a agregované vzorky obsahu uživatelů mohou být použity ke zlepšení služeb, pokud se uživatel neodhlásí, a že prompty generativní AI putují k poskytovatelům velkých jazykových modelů, kteří obsah nesmějí použít k trénování (https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ).

Jazyky: společnost 10. září 2025 oznámila vícejazyčnou gramatiku a pravopis pro španělštinu, francouzštinu, němčinu, portugalštinu a italštinu (https://www.grammarly.com/blog/product/multilingual-support-launch/) a 11. března 2026 rozšířila gramatiku a pravopis v reálném čase na 22 jazyků včetně maďarštiny a rumunštiny jako beta, která nabízí pouze opravy, přičemž srozumitelnost a tón mají následovat (https://www.grammarly.com/blog/product/multilingual-support-in-additional-languages/). Článek uvádí, že kvalita se stále zpřesňuje. Hloubka pro ro a hu je proto neprokázaná a pravděpodobně menší než pro angličtinu.

Limity bezplatného plánu: 100 AI promptů měsíčně, základní gramatika a pravopis, detekce tónu bez změny tónu, žádné přepisy celých vět ani kontrola plagiátů **[třetí strana: https://eesel.ai/blog/grammarly-pricing, 9. června 2026 a https://costbench.com/software/ai-writing-tools/grammarly/free-plan]**. Pro stojí 12 USD za člena měsíčně při roční fakturaci (144 USD předem) nebo 30 USD měsíčně při měsíční fakturaci **[třetí strana]**. Limity znaků: žádné nalezeny **[neověřeno]**.

Platformy: rozšíření prohlížeče, desktopové aplikace pro Windows a Mac, klávesnice pro iOS a Android, Google Docs (materiály agregátorů a výrobce; tvrzení o klávesnici z https://costbench.com výše **[třetí strana]**).

Aktivita: spuštění nových jazyků v září 2025 a březnu 2026, tedy velmi aktivní. Přístupnost: žádné prohlášení nezkontrolováno **[neověřeno]**.

### 3.4 Microsoft Editor

Model běhu: cloud pro gramatiku. Stránka podpory Microsoftu uvádí, že v Edge se napsaný text pro pravopis a gramatiku odesílá do cloudové služby Microsoftu, která jej neukládá a po zpracování maže, že predikce textu ukládá napsané znaky do mezipaměti až na 30 dní, je-li zapnuta, a že pravopis „Basic“ v Edge běží pouze na zařízení (https://support.microsoft.com/en-au/office/welcome-to-the-microsoft-editor-browser-extension-9a5ee6c4-f6b7-4b26-bbca-cd38a8b44d6a). Rozšíření vyžaduje účet Microsoft.

Jazyky: více než 20. Podle tabulky dostupnosti Microsoftu mají z osmi původně cílených jazyků (ro, en, fr, es, pt, de, it, hu) angličtina, francouzština, španělština, portugalština (obě varianty), němčina, italština a maďarština pravopis, gramatiku i zpřesnění, zatímco rumunština má pouze pravopis (https://support.microsoft.com/en-au/word/editor-s-spelling-grammar-and-refinement-availability-by-language). Z toho vyplývá, že Microsoft Editor je mezi zkoumanými nástroji nejsilnějším etablovaným řešením pro maďarštinu a slabší než cílená pravidla ERATA pro rumunskou gramatiku.

Zdarma versus placené: zdarma dává základní pravopis a gramatiku; zpřesnění (srozumitelnost, stručnost, formálnost, slovní zásoba) vyžadují Microsoft 365 (https://support.microsoft.com/office/microsoft-editor-checks-grammar-and-more-in-documents-mail-and-the-web-91ecbe1b-d021-4e9e-a82e-abc4cd7163d7). Limity znaků: nenalezeny **[neověřeno]**. Platformy: Edge vestavěný, rozšíření pro Chrome a Edge, Word pro web, Word pro Windows, Outlook na webu. Aktivita a prohlášení o přístupnosti: neověřeno; produkty Microsoftu obecně zveřejňují zprávy o shodě s přístupností, ale žádná nebyla získána **[neověřeno]**.

### 3.5 Nativní kontrola pravopisu v Chrome a Firefoxu (Hunspell)

Chrome má základní kontrolu pravopisu poskytovanou prohlížečem nebo operačním systémem, která neposílá text Googlu, a „rozšířenou“ kontrolu, která posílá Googlu text napsaný v prohlížeči (https://support.google.com/chrome/answer/12027911). Firefox podtrhuje neznámá slova ve víceřádkových textových polích pomocí nainstalovaných slovníků, umožňuje uživatelům přidávat slovníky a zapnout jich několik najednou a poznamenává, že některé jazyky z licenčních důvodů žádný slovník nedodávají (https://support.mozilla.org/fi/kb/how-do-i-use-firefox-spell-checker). Ani jeden gramatiku nekontroluje. Jazyky a pokrytí platforem se řídí slovníky prohlížeče a OS; stránka Chrome jazyky neuvádí **[neověřeno]**. Oba jsou zdarma a lokální (základní režim) a jsou základnou, kterou musí ERATA v kvalitě pravopisu překonat. Zda vlastní engine Hunspell v ERATA dosahuje kvality nativních návrhů, zde nebylo měřeno.

### 3.6 Vale

Vale je příkazový linter prózy pod licencí MIT pro Windows, macOS a Linux, postavený na souborech stylů YAML, které mohou používat regulární výrazy (https://docs.vale.sh). Neprovádí obecnou kontrolu gramatiky a sám žádné rady nedává. Podporuje neanglické slovníky Hunspell přes vlastní pravidlo `spelling`, s uvedeným omezením, že direktivy `MAP`, `KEY` a `PHONE` se pro návrhy nečtou (https://docs.vale.sh/guides/hunspell). Verze 3.22.0 je na sledovači vydání uvedena s datem jen jako „před 2 měsíci“, tedy zhruba září 2026 **[třetí strana; přesné datum neověřeno: https://newreleases.io/project/github/vale-cli/vale/release/v3.22.0]**. Lokální, data neopouštějí stroj. Žádné GUI a žádná integrace do prohlížeče. Žádný limit znaků nenalezen. Přístupnost se ve stejném smyslu neuplatňuje; nezkontrolováno.

### 3.7 LTeX a LTeX+ (ltex-ls-plus)

LTeX+ je jazykový server a rozšíření VS Code, které aplikuje LanguageTool na LaTeX, Markdown, Typst, AsciiDoc, Org, Quarto, reStructuredText a další značkovací jazyky, v asi 40 jazycích včetně de, fr, es, pt, it a dalších (https://ltex-plus.github.io/ltex-plus/supported-languages.html). Maďarština a rumunština nebyly jmenovány v čitelné části stránky **[neověřeno]**. Poslední vydání 18.7.0 z 13. června 2026, s přibaleným LanguageTool 6.8 a inkrementální rekontrolou odstavců; 18.7.1 je uvedena jako nadcházející (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html). Může běžet proti přibalenému kontroloru nebo serveru LanguageTool a může přijímat přihlašovací údaje LanguageTool Premium, takže zda data opouštějí stroj, závisí na konfiguraci; oficiální stránky chování offline výslovně neuváděly **[neověřeno]**. Původní projekt LTeX se popisuje jako nástupce opuštěného rozšíření a jeho web ukazuje starší čísla verzí; datum jeho posledního vydání se nepodařilo zjistit **[neověřeno]**. Platformy: VS Code, Emacs, Neovim, Sublime, Helix a jakýkoli klient LSP (https://ltex-plus.github.io/ltex-plus/installation-usage.html). Není to nástroj pro prohlížeč, takže s ERATA se překrývá jen sdíleným používáním offline enginu.

### 3.8 Ginger a Reverso

Kontrola gramatiky Reverso je uváděna jako pokrývající angličtinu, španělštinu, francouzštinu a italštinu (překlad 28 jazyků), s bezplatnými aplikacemi pro Mac, Windows, iOS a Android a rozšířeními pro Chrome, Edge a Firefox; bezplatná verze omezuje délku textu a objem dokumentů bez zveřejněných čísel na použité stránce; zkontrolováno 13. září 2026 **[třetí strana: https://tooldirectory.ai/tools/reverso]**. Pokud lze usuzovat, je cloudová; žádné zásady ochrany osobních údajů nebyly čteny **[neověřeno]**. Ani rumunština, ani maďarština, ani němčina, ani portugalština nejsou u kontroly gramatiky Reverso v tomto zdroji uvedeny.

Ginger: záznam v Chrome uvádí, že překlad pokrývá 40 a více jazyků a že Ginger „neukládá žádné osobní údaje“ (https://chrome.google.com/webstore/detail/ginger-ai-grammar-spell-c/kdfieneakcjfaiglcfcgkidlkmlijjnh/reviews). Agregátor uvádí Premium za 13,99 USD měsíčně a bezplatný plán s denním limitem oprav nezveřejněné velikosti **[třetí strana: https://toolradar.com/tools/ginger-software/pricing]**. Jazyky gramatiky Ginger se nepodařilo zjistit **[neověřeno]**, stejně jako datum jeho posledního vydání.

## 4. Jazyková hloubka pro osm původně cílených jazyků

| Jazyk | ERATA 0.5 | LanguageTool | Harper | Grammarly | Microsoft Editor | Nativní prohlížeč | LTeX+ |
|---|---|---|---|---|---|---|---|
| ro | Přibalený Hunspell (asi 181 tis. položek slovníku), 18 objektů pravidel, obnova diakritiky | 457 XML pravidel, žádné změny pravidel za 6 měsíců (snímek 6.6); není v přeformulování | N | Beta, pouze opravy (březen 2026) | Pouze pravopis | Pravopis, je-li nainstalován slovník | Zahrnuto přes LanguageTool, hloubka jako LT |
| en | Přibalené US a GB (asi 50 tis. položek v souboru US), 5 objektů pravidel | 6 074 XML pravidel plus 686 dvojic záměn (LT 6.6) | Ano, hluboký a rychlý, počet nezveřejněn | Ano, nejsilnější | Ano | Pravopis | Ano |
| fr | Přibalený (asi 85 tis. položek), 5 objektů pravidel, pravidla mezer, diakritika | 6 984 XML pravidel | N | Ano (od září 2025) | Ano | Pravopis | Ano |
| es | Přibalený (asi 58 tis. položek), 3 objekty pravidel, převrácené znaky, diakritika | 1 644 XML pravidel | N | Ano | Ano | Pravopis | Ano |
| pt | Přibalený (největší slovník, asi 312 tis. položek; BR a PT), 2 objekty pravidel | 2 919 XML pravidel, velmi aktivní | N | Ano | Ano (BR a PT) | Pravopis | Ano |
| de | Přibalený (asi 258 tis. položek, GPL), 13 objektů pravidel | 5 224 XML pravidel | N | Ano | Ano | Pravopis | Ano |
| it | Přibalený (asi 95 tis. položek, GPL), 11 objektů pravidel | 141 XML pravidel, žádné změny pravidel za 6 měsíců (snímek 6.6) | N | Ano | Ano | Pravopis | Ano |
| hu | Přibalený (asi 98 tis. položek, zvoleno MPL-2.0), 12 objektů pravidel; zahrnuto rozpoznání jazyka; nehodnoceno na reálných textech | Není v jazykové tabulce | N | Beta, pouze opravy | Pravopis, gramatika, zpřesnění | Pravopis, je-li nainstalován slovník | Nepotvrzeno |

Velikosti slovníků ERATA jsou počty řádků souborů `.dic` a nejsou měřítkem správnosti. Ostatních 19 jazyků (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy, eo, la) se zde nesrovnává: byly mimo původní rozsah a pokrytí konkurentů pro ně nebylo zkoumáno. Počty konkurentů jsou vlastní statistikou projektu pro snapshot z roku 2025 (oddíl 3.1).

## 5. Kde ERATA prohrává

Nejslabším místem ERATA je hrubé gramatické pokrytí. S asi 270 ručně psanými objekty pravidel rozloženými na 27 jazyků (od 2 do 18 na jazyk a jen 2 až 5 v en, es, fr a pt) se nemůže vyrovnat enginům s tisíci pravidel na hlavní jazyk a její vlastní README připouští, že má méně gramatických pravidel než zavedené kontrolory. I v angličtině, kde je její sada pravidel (pět objektů pravidel) v poměru k trhu nejtenčí, čelí Harperu, bezplatnému lokálnímu konkurentovi s velmi aktivním vývojem, a Grammarly. Jazyky přidané ve verzích 0.4.0 a 0.5.0 jsou pokryty většinou slovníkovým pravopisem a několika typografickými a gramatickými kontrolami a tři z nich (krymská tatarština, rusínština, romština) jen částečnými seznamy slov s kontrolou pravopisu ve výchozím stavu vypnutou; Microsoft Editor a beta Grammarly pokrývají několik těchto jazyků a maďarštinu s mnohem větší hloubkou.

Pokud jde o AI a styl, ERATA nabízí jen dvě stylistická pravidla, skóre čitelnosti podobné Fleschovu a volitelné přeformulování, které si uživatel musí zapojit na model na localhostu. Grammarly, LanguageTool Premium a Microsoft 365 Editor nabízejí srozumitelnost, tón, stručnost a přepis jedním kliknutím přímo v kontroloru bez nastavování. Cesta přeformulování v ERATA vyžaduje, aby uživatel provozoval vlastní inferenční engine, což je skutečná překážka pro netechnické publikum, které by jinak nástroj orientovaný na soukromí ocenilo.

Statistická vrstva chybí. Hledání ve zdrojovém kódu logiky n-gramů, frekvencí nebo dvojic záměn nic nenašlo. LanguageTool uvádí data dvojic záměn (686 dvojic pro angličtinu ve snapshotu z roku 2025), která zachytí chyby ve skutečných slovech, například there/their, které Hunspell nevidí a které regulární pravidla pokrývají jen u ručně vybraných frází. ERATA také nemá žádné řazení návrhů pravopisu podle frekvence slov, takže pořadí návrhů závisí jen na heuristikách ceny úprav a její úspěšnost na první pozici nebyla proti nativním kontrolorům pravopisu prohlížečů měřena.

Chybí učení z kontextu. Grammarly a další se přizpůsobují přijatým a ignorovaným návrhům uživatele, doménové slovní zásobě a týmovým stylistickým příručkám. ERATA má osobní slovník a vlastní regulární pravidla, což je ruční. Premium LanguageTool nabízí osobního stylového průvodce s importem CSV; ERATA má editor regulárních pravidel, ale nic, co by se podobalo sdílené týmové konfiguraci.

Pokrytí povrchů je úzké. Chybí podpora Google Docs (editor na canvasu, jak README přiznává), podpora mobilních zařízení, desktopová nebo systémová integrace a doplněk pro Word, Outlook či e-mail. Safari je netestováno a automatizované testy běží jen na Chromiu. Stav distribuce v obchodech s rozšířeními není v repozitáři zdokumentován, takže dohledatelnost, automatické aktualizace a schvalování obchodem jsou otevřené otázky.

Existuje také mezera v důkazech. Údaje o přesnosti, úplnosti a falešných poplaších existují jen pro hodnoticí sady psané autorem (`npm run eval`), nikoli pro nezávislý korpus, nebyl nalezen žádný externí audit přístupnosti a projekt je několik dní starý (první vydání z 18. listopadu 2026), takže nemá uživatelskou základnu, historii hlášení ani záznam o údržbě, což má význam u nástrojů, na které se uživatelé spoléhají každý den. Všechny překlady rozhraní a dokumentace kromě osmi základních jazyků jsou nerecenzované strojové překlady a 30 přibalených slovníků jsou data třetích stran pod vlastními licencemi, několik pouze GPL, což musí dodržet každý, kdo je znovu použije; balíček rozšíření má asi 37 MB zazipovaný.

## 6. Kde ERATA vítězí

Nejsilnějším argumentem ERATA je architektonické soukromí. Nemá server, účet, telemetrii ani síťové oprávnění kromě volitelného, ve výchozím stavu vypnutého koncového bodu přeformulování na localhostu (PRIVACY.md). LanguageTool, Grammarly i Microsoft Editor posílají text do cloudů výrobců a zásady LanguageTool přiznávají sběr obsahu a metadat na úrovni rozšíření, přehrávání relací a analytiku a nespecifikovanou dobu uchování. Tuto vlastnost splňují jen Harper a Vale, přičemž Harper pokrývá jen angličtinu a Vale je nástroj pro vývojáře.

Druhou výhodou je kombinace jazyků s provozem offline. Mezi lokálními nástroji pokrývá Harper jen angličtinu; nativní kontrola pravopisu v prohlížečích pokrývá pravopis v mnoha jazycích bez gramatiky; Vale vyžaduje nastavení. ERATA je jediný zkoumaný produkt, který v rozšíření prohlížeče nabízí lokální pravopis plus cílená pravidla pro rumunštinu, francouzštinu, španělštinu, portugalštinu a angličtinu a lokální slovníkový pravopis celkem pro 27 jazyků. Pro rumunštinu zvlášť platí, že stránka projektu LanguageTool pro tento jazyk neukazuje nedávné změny pravidel a Microsoft Editor nabízí jen pravopis, takže vyhrazená pravidla ERATA (cedilla versus čárka pod písmenem, „să/sa“, „într-un“, „între 5 și 10“, čárky před „dar/însă“, pleonasmy, klitika, „iar/i-ar“) oslovují niku, kterou etablovaní hráči obsluhují slabě. Obnova diakritiky pro ro, fr, es a pt je funkce, kterou žádný z dalších produktů zdokumentovaných v této studii neinzeruje, ačkoli absence nebyla vyčerpávajícím způsobem ověřena u každého konkurenta.

Za třetí, ERATA je prostá cenových a limitních turbulencí kolem LanguageTool, jehož vlastní stránky se v limitech zdarma rozcházejí od 2 000 do 20 000 znaků a jehož rozšíření nyní možná vyžaduje předplatné. ERATA nemá ve svém uživatelském návrhu žádný strop, ale skript na pozadí zkracuje kontrolovaný text na 80 000 znaků (extension/background.js), což je stále daleko nad limity LanguageTool Free a srovnatelné s LanguageTool Premium, a výkon u velkých textů nebyl testován. Za čtvrté, rozšiřitelnost je neobvyklá: uživatelé mohou importovat libovolný slovník Hunspell, psát regulární pravidla, nastavovat přepínače pro jednotlivé weby a importovat či exportovat nastavení, což je kombinace, kterou jinak najdeme jen ve Vale, jenž nemá uživatelské rozhraní v prohlížeči. Za páté, přístupné značky (vlnovité, plné, čárkované, tečkované podtržení) a nenápadné překrytí, které nemění DOM stránky, jsou výslovnými cíli návrhu; žádné tvrzení konkurentů o přístupnosti nebylo nalezeno, ale přístupnost samotné ERATA nebyla nezávisle auditována. A konečně licence MIT pro kód (přibalené slovníky si ponechávají vlastní licence) a zdokumentovaný clean-room proces usnadňují opětovné použití ve veřejném sektoru, například při kontrolách veřejných zakázek, kde cloudové gramatické služby nejsou povoleny.

## 7. Prioritizované mezery k uzavření (maximálně 15)

Škála pracnosti: S jsou dny, M týdny, L měsíce. Pořadí odráží dopad na deklarovaný slib produktu (lokální, vícejazyčný, hluboká rumunština) a na důvěryhodnost.

1. Vytvořit hodnoticí korpus a zveřejnit přesnost, úplnost a míru falešných poplachů podle jazyka (nejprve ro, en, fr, es, pt), včetně srovnání se základní úrovní jen s Hunspell. Bez toho je každé výše uvedené tvrzení neměřené. Pracnost M.
2. Rozšířit pokrytí gramatickými pravidly v cílových jazycích, počínaje nejčastějšími skutečnými chybami v ro, poté en, fr, es, pt, výhradně z původních zdrojů (korpusový výzkum, oficiální pravopisné příručky, gramatické příručky). Pracnost L, průběžně.
3. Přidat statistickou vrstvu pro chyby ve skutečných slovech: dvojice záměn a kompaktní model n-gramů nebo frekvence slov pro každý jazyk, vytvořený z volně licencovaných korpusů, a frekvenci slov využít k řazení návrhů pravopisu. Pracnost L.
4. Maďarština: hotovo ve verzi 0.5.0 (přibalený slovník, rozpoznání jazyka a balíček pravidel s 12 objekty pravidel); zbývá hodnocení na reálných textech. Pracnost S.
5. Němčina a italština: slovníky přibaleny pod licencemi GPL a balíčky pravidel rozšířeny ve verzi 0.5.0 na 13 a 11 objektů pravidel; zbývá hodnocení a další pravidla. Pracnost M.
6. Podpora Google Docs, například přes export textu dokumentu nebo režim přístupného DOM, je-li k dispozici, ověřená proti tomu, jak ji řeší Harper (jeho mechanismus zde není ověřen). Pracnost L.
7. Mobilní zařízení: posoudit podporu rozšíření ve Firefoxu pro Android a sestavení pro Safari na iOS; spustit a zdokumentovat cestu přes Safari, která je nyní označena jako netestovaná. Pracnost M až L.
8. Kontroly stylu a srozumitelnosti, které nepotřebují AI: trpný rod, rozvlékavost, nominalizace, varianty délky věty podle jazyka, opakované začátky vět, seznamy inkluzivního jazyka jako volitelné balíčky. Pracnost M.
9. Usnadnit volitelné lokální přeformulování LLM: průvodce nastavením pro běžná lokální běhová prostředí, šablony promptů podle jazyka a volitelný model v prohlížeči, aby server na localhostu nebyl povinný. Pracnost M až L.
10. Učení z kontextu, které zůstává lokální: pamatovat si přijaté a ignorované návrhy podle webu a pole, nabízet přidání častých neznámých slov do osobního slovníku a sady pravidel podle domény. Pracnost M.
11. Sdílitelné balíčky pravidel a týmová konfigurace: podepsaný, verzovaný importní formát pro vlastní pravidla a slovníky, funkčně srovnatelný se styly Vale nebo se stylovým průvodcem s importem CSV, plus nasazení spravovanými zásadami pro organizace. Pracnost M.
12. Automatizace testů ve více prohlížečích pro Firefox a pokud možno Safari v CI a regresní sada z hodnoticího korpusu. Pracnost S až M.
13. Nezávislá revize přístupnosti (oznamování problémů čtečkou obrazovky, oprava pouze z klávesnice, kontrast značek, režim vysokého kontrastu) a zveřejnění prohlášení o shodě. Pracnost S až M.
14. Distribuce v obchodech a signály důvěry: zveřejnit v Chrome Web Store, Edge Add-ons a Firefox Add-ons, s reprodukovatelnými sestaveními a veřejným rytmem seznamu změn. Pracnost S.
15. Volitelné rozhraní jazykového serveru nebo příkazového řádku, které využije jádro enginu, aby mohlo sloužit editorům a dokumentačním řetězcům, tedy oblasti, kde jsou LTeX+ a Vale zavedené. Pracnost M.

## 8. Položky, které nebylo možné ověřit

Aktuální ceny LanguageTool Premium a Grammarly Pro; správné limity znaků LanguageTool pro bezplatnou verzi a Premium; zda rozšíření prohlížeče LanguageTool stále funguje bez předplatného; počet pravidel Harperu a jeho přesná podpora Google Docs; počty pravidel LanguageTool pro rok 2026; datum Vale 3.22.0 a posledních vydání Ginger a Reverso; jakákoli prohlášení konkurentů o přístupnosti; jazyky gramatiky a podmínky ochrany soukromí u Reverso a Ginger; zda LTeX+ kontroluje maďarštinu a rumunštinu a jak se chová zcela offline; a vlastní kvalita návrhů ERATA, míra falešných poplachů a její chování na 27 přibalených slovnících nad rámec autorových vlastních hodnoticích sad.
