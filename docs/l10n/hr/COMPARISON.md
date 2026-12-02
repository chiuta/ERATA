# ERATA 0.5 naspram alternativa: suprotstavljena usporedba

[English](../../COMPARISON.md) · [Română](../ro/COMPARISON.md) · [Français](../fr/COMPARISON.md) · [Italiano](../it/COMPARISON.md) · [Español](../es/COMPARISON.md) · [Português](../pt/COMPARISON.md) · [Deutsch](../de/COMPARISON.md) · [Magyar](../hu/COMPARISON.md) · [Українська](../uk/COMPARISON.md) · [Türkçe](../tr/COMPARISON.md) · [Qırımtatarca](../crh/COMPARISON.md) · [Русский](../ru/COMPARISON.md) · [Српски](../sr/COMPARISON.md) · [Slovenčina](../sk/COMPARISON.md) · [Български](../bg/COMPARISON.md) · **Hrvatski** · [Ελληνικά](../el/COMPARISON.md) · [ייִדיש](../yi/COMPARISON.md) · [Čeština](../cs/COMPARISON.md) · [Polski](../pl/COMPARISON.md) · [Հայերեն](../hy/COMPARISON.md) · [Русиньскый](../rue/COMPARISON.md) · [Shqip](../sq/COMPARISON.md) · [Македонски](../mk/COMPARISON.md) · [Romani](../rmy/COMPARISON.md) · [Esperanto](../eo/COMPARISON.md) · [Latina](../la/COMPARISON.md)

Verzija: 0.5.1 · Posljednje ažuriranje: 28. studenoga 2026.

Pripremljeno 18. studenoga 2026. za ERATA 0.3 i osvježeno 28. studenoga 2026. za ERATA 0.5.0: ažurirane su samo tvrdnje o ERATA, dok su činjenice o konkurentima one prikupljene 2026-11-18 i nisu ponovno provjeravane. Svi mrežni izvori posjećeni su 2026-11-18, a korištene su samo javne stranice proizvoda, dokumentacija, stranice s cijenama, politike privatnosti i stranice u trgovinama proširenja. Nije otvaran nikakav izvorni kôd niti datoteke pravila LanguageToola (clean-room ograničenje, vidi CLEANROOM.md). Gdje se činjenica mogla naći samo na agregatoru treće strane, označena je **[treća strana]**; gdje se izvori ne slažu ili ništa nije pronađeno, označena je **[neprovjereno]**. Brojke o ERATA dobivene su prebrojavanjem u repozitoriju na putanji `chiuta/ERATA` i približne su gdje je to navedeno.

## 1. Metoda i napomene

Vlastite brojke ERATA izmjerene su lokalno 28. studenoga 2026. (verzija 0.5.0): `src/core/rules/` registrira 269 jezično specifičnih objekata pravila za 27 jezika (na primjer ro 18, bg 14, de 13, hu 12, it 11, en 5, fr 5, es 3, pt 2), plus 12 jezično neovisnih pravila i 2 stilska pravila u `src/core/style.js`. Mnogi od tih objekata su „tablična pravila” koja objedinjuju više regularnih uzoraka, pa broj objekata nije ni broj uzoraka ni mjera kvalitete; procjena iz 0.3 od oko sto provjera zamijenjena je ovim prebrojavanjem, koje i dalje nije revidirano. Ugrađeni Hunspell rječnici sada postoje za svih 27 jezika (`dict/meta.json`; 30 datoteka rječnika), ali su tri od njih (crh, rmy, rue) djelomični popisi riječi sa zadano isključenim pravopisom, a većina su podaci trećih strana pod vlastitim licencijama, nekoliko samo pod GPL-om (`dict/LICENSES.md`). Prepoznavanje jezika pokriva svih 27 jezika.

Broj pravila kod konkurenata proizvođači gotovo nikada ne objavljuju. Jedina javna statistika po jezicima za LanguageTool motor koja je pronađena potječe sa stranice dokumentacije projekta i opisuje LanguageTool 6.6 (27. ožujka 2025.), dakle stara je oko 20 mjeseci. Svaku brojku konkurenata u nastavku tretirajte kao donju granicu onoga što danas postoji i kao snimku, a ne kao trenutni broj.

Napomena o kvaliteti dokaza: ograničenja besplatnog plana i cijene Premiuma za LanguageTool međusobno su proturječni u izvorima (vidi odjeljak 3.1). Cijene Grammarlyja, Gingera i Reversa uglavnom potječu s agregatora trećih strana jer se službene stranice s cijenama nisu učitale putem istraživačkih alata.

## 2. Sažeta matrica

Legenda: Y = da, N = ne, P = djelomično, ? = neprovjereno.

| Mogućnost | ERATA 0.5 | LanguageTool Free | LanguageTool Premium | Harper | Grammarly Free | Microsoft Editor | Izvorna provjera Chrome/Firefox | Vale | Ginger / Reverso | LTeX+ (ltex-ls-plus) |
|---|---|---|---|---|---|---|---|---|---|---|
| Radi potpuno lokalno | Y | N zadano (web provjera) | N zadano | Y | N | N za gramatiku; lokalni pravopis samo u Edge načinu „Basic” | Y za osnovni pravopis; N za „Enhanced” u Chromeu | Y | N | P (moguć ugrađeni motor; hostirani API opcionalno) [pojedinosti neprovjerene] |
| Tekst napušta uređaj | Ne (samo opcionalno prepisivanje preko localhosta) | Da, na poslužitelje proizvođača | Da | Ne | Da (AWS, SAD) | Da (Microsoftov oblak) | Ne (osnovni); Da (poboljšani u Chromeu) | Ne | Da | Ne ako je ugrađen; da ako je odabran hostirani API |
| Potreban račun | Ne | Ne za web-stranicu; stranica proširenja kaže da je samo za Premium | Da | Ne | Da | Microsoftov račun | Ne | Ne | Da za većinu značajki ? | Ne |
| Proširenje za preglednik | Y (Chromium, Firefox; Safari netestiran) | Samo stranica; proširenje je, prema izvješćima, samo za Premium | Y | Y (Chrome, Firefox, Edge) | Y | Y (Chrome, Edge) | Ugrađeno | N | Y | N (uređivači) |
| Google Docs | N | N | Y (dodatak) | P: u bilješkama uz izdanje spominju se ispravci za Google Docs [dubina neprovjerena] | Y | N ? | N | N | N ? | N |
| Mobilni | N | iOS aplikacija | iOS aplikacija, ostalo ? | N | Y (tipkovnice) | preko Microsoftovih aplikacija ? | pravopis OS-a | N | Y (Reverso aplikacije) | N |
| Desktop aplikacije | N | Windows/macOS aplikacije | isto | macOS aplikacija | Windows/macOS | Word | n/p | CLI | Y | preko uređivača |
| Prepoznavanje jezika po odlomku | Y | Y ? | Y ? | N (samo engleski) | ? | ? | N | N | ? | P („auto” način u 18.7.0) |
| Obnova dijakritika | Y (ro, fr, es, pt) | N ? | N ? | N | N ? | N ? | N | N | N ? | N |
| Vlastita regularna pravila | Y | N (Premium ima stilski vodič) | Y (Personal Style Guide, CSV uvoz) | N ? | N | N | N | Y (YAML, regex) | N | preko LanguageTool konfiguracije |
| Uvoz Hunspell rječnika | Y | N | N | N | N | N | Y (rječnici koji se mogu instalirati) | Y | N | N ? |
| LLM / UI prepisivanje | Opcionalno, samo lokalno, zadano isključeno | 3 do 5 dnevno (izvori se razilaze) | Neograničeno parafraziranje | N (izričito bez LLM-a) | 100 upita mjesečno (Free) | Usavršavanja zahtijevaju Microsoft 365 | N | N | Y | N |
| Otvoreni kôd | Y (Apache-2.0) | Motor Y; proširenje N | isto | Y (Apache-2.0) | N | N | Y (preglednici) | Y (MIT) | N | Y |
| Cijena | Besplatno | Besplatno (ograničeno) | Vidi 3.1 | Besplatno | Besplatno; Pro vidi 3.4 | Besplatan osnovni; M365 za usavršavanja | Besplatno | Besplatno | Vidi 3.8 | Besplatno |

## 3. Nalazi po proizvodima

### 3.1 LanguageTool (besplatni i Premium)

Model rada: zadano oblak. Stranica u Chrome Web Storeu (verzija 11.5.0, ažurirana 21. listopada 2026., oko 2 000 000 korisnika, ocjena 3,3) navodi da se tekst zadano šalje na languagetool.org putem šifrirane veze i da programer otkriva prikupljanje osobnih komunikacija, sadržaja web-stranica i aktivnosti korisnika. Izvor: https://chromewebstore.google.com/detail/ai-grammar-checker-paraph/oldceeleldhonbafppcapldpdifcinji (posjećeno 2026-11-18). Moguć je vlastiti poslužitelj na koji se proširenje može usmjeriti, ali pregled treće strane tvrdi da vlastiti poslužitelj sadrži samo osnovna pravila **[treća strana, https://hackceleration.com/labs/switch/languagetool]**.

Koji podaci napuštaju uređaj: politika privatnosti (https://languagetool.org/legal/privacy, posjećeno 2026-11-18) kaže da obrađuje unesen tekst i metapodatke kao što su IP, korisnički ID i URL izvora, da proširenja preglednika mogu prikupljati sadržaj i metapodatke s posjećenih stranica tijekom sesije, da je zadržavanje „komercijalno razumno razdoblje” bez navedenog roka i da se na vlasništvima proizvođača koriste alati za ponovnu reprodukciju sesija i analitiku. Također navodi da se unosi korisnika u LanguageTool ne koriste za treniranje modela proizvođača. Politika ne spominje smještaj podataka u EU i poziva se na zaštitne mjere prijenosa za obradu izvan EGP-a.

Važna i neriješena proturječnost o pristupu proširenju: službeni članak pomoći kaže da je proširenje za preglednik sada dostupno samo pretplatnicima Premiuma, a besplatni korisnici zadržavaju web-provjeru gramatike i alat za parafraziranje (https://help.languagetool.org/hc/en-us/articles/39254502438551). Tekst iz Chrome Web Storea preuzet istoga dana kaže „Za korištenje ovog proširenja nije potreban račun”. Pregled treće strane tvrdi da je proširenje postalo samo za Premium 2026. bez točnog datuma **[treća strana]**. Autor ERATA treba to provjeriti instaliranjem trenutnog proširenja jer je to najpovoljnija tržišna činjenica za besplatnu, lokalnu alternativu.

Ograničenja broja znakova, sva proturječna **[neprovjereno]**: stranica Premiuma na https://languagetool.org/premium prikazuje 2000 znakova po polju (besplatno) i 150 000 (Premium); službeni članak pomoći prikazuje 10 000 i 100 000 (https://help.languagetool.org/en/articles/307894-what-is-the-difference-between-the-free-version-of-languagetool-and-languagetool-premium); zapis u katalogu preuzimanja prikazuje 10 000 i 40 000 (https://www.majorgeeks.com/files/details/languagetool.html); agregator prikazuje 20 000 i 150 000 **[treća strana]**. Vjerojatno objašnjenje je da se ograničenja razlikuju po površini (web-stranica, proširenje, API) i da su se s vremenom mijenjala, ali to nije potvrđeno.

Cijena: službene cijene nisu se učitale. Agregatori navode $69,90 godišnje i $24,90 mjesečno **[treća strana]**, a drugi navodi $4,99 mjesečno **[treća strana]**; zapis u katalogu preuzimanja navodi $69,90 godišnje (majorgeeks, gore). Ne navodite cijenu bez provjere aktualne stranice.

Jezici i dubina: proizvođač kaže 30 ili više jezika, pri čemu poboljšane provjere Premiuma pokrivaju engleski, njemački, francuski, španjolski, nizozemski, poljski i portugalski (https://languagetool.org/premium). Njegov članak o podržanim jezicima (objavljen 13. lipnja 2025., revidiran 10. ožujka 2026.) navodi talijanski i rumunjski samo kao „također podržane” i kaže da ih preoblikovanje ne pokriva (https://languagetool.org/insights/post/product-languages-supported/). Mađarski se ondje ne spominje i nije u jezičnoj tablici projekta. Ta tablica (https://dev.languagetool.org/languages, LanguageTool 6.6, ožujak 2025.) daje brojeve XML pravila: rumunjski 457, talijanski 141, njemački 5224, francuski 6984, španjolski 1644, portugalski 2919, engleski 6074, i za rumunjski i talijanski pokazuje da nema promjena pravila u posljednjih šest mjeseci (njegov stupac „Activity”; sama stranica nema oznaku „inactive”). To su statistike projekta proizvođača, a ne mjere kvalitete, ali pokazuju razmjer jaza prema 269 objekata pravila ERATA specifičnih za jezik, za svih 27 jezika zajedno. Čak i za rumunjski, gdje LanguageTool, prema izvješćima, stagnira, njegovih 457 pravila daleko je iznad 18 objekata pravila ERATA, pa je prednost ERATA u rumunjskom u ciljanim pravilima i dijakriticima, a ne u broju.

Platforme: dodaci za preglednike Chrome, Edge, Firefox, Opera, Safari; dodaci za e-poštu (Gmail, Outlook beta, Apple Mail, Thunderbird); Google Docs, Word, Pages, LibreOffice; Windows, macOS i iOS aplikacije (https://languagetool.org/premium).

Aktivnost projekta: stranica proširenja prikazuje verziju 11.5.0 od 21. listopada 2026. (poveznica na trgovinu gore). Za motor otvorenog koda, stranica plana razvoja za programere kaže da je posljednje numerirano izdanje koje navodi 6.6 (27. ožujka 2025.) i da od tada projekt koristi dnevne snimke bez novih numeriranih ZIP datoteka (https://dev.languagetool.org/roadmap). Ipak, bilješke uz izdanja LTeX+ spominju ugrađeni LanguageTool 6.7 (listopad 2025.) i 6.8 (lipanj 2026.) (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html), pa je motor očito živ. Proturječnost stranica označena je **[neprovjereno]**.

Pristupačnost: nije pronađena izjava o pristupačnosti niti tvrdnja o usklađenosti **[neprovjereno]**.

### 3.2 Harper

Model rada: potpuno lokalno; stranica kaže da se provjera izvodi na uređaju, bez telemetrije, bez LLM-a, i da podaci nikada ne napuštaju uređaj (https://writewithharper.com/). Stranica u Chrome Storeu kaže da programer neće prikupljati niti koristiti podatke; dozvole u Firefoxu su kartice i podaci svih stranica (https://addons.mozilla.org/en-GB/firefox/addon/private-grammar-checker-harper).

Jezici: samo engleski (američki, britanski, kanadski, australski, indijski); ostali jezici opisani su kao budući cilj. Dakle, Harper ne nudi ništa za ro/fr/es/pt/de/it/hu. Broj pravila: nije objavljen (tako kaže https://www.everydev.ai/tools/harper) **[neprovjereno]**.

Ograničenja: nije navedeno ograničenje broja znakova; proizvođač tvrdi prijedloge za manje od 10 ms.

Cijena: besplatno, Apache-2.0.

Platforme: macOS desktop aplikacija, Chrome, Edge i Firefox proširenja, VS Code, Obsidian, Neovim, Zed, WordPress, konfiguracije za Emacs/Helix/Sublime, jezični poslužitelj, JavaScript biblioteka i Rust crate (https://writewithharper.com/). Bilješke uz izdanje v3.1.0 spominju rad s Google Docs i poboljšanja za WordPress Gutenberg (https://newreleases.io/project/github/Automattic/harper/release/v3.1.0), pa je Google Docs vjerojatno podržan preko proširenja, ali nijedna stranica proizvođača to ne potvrđuje **[neprovjereno]**.

Aktivnost: verzija 3.2.0 u Chrome Web Storeu i Firefoxu, ažurirana 13. studenoga 2026., oko 30 000 Chrome korisnika i 6242 Firefox korisnika (poveznice gore i https://chromewebstore.google.com/detail/private-grammar-checking/lodbfhdipoipcjmlebjbgmmgekckhpfb). Vrlo aktivan.

Pristupačnost: ništa nije pronađeno **[neprovjereno]**.

### 3.3 Grammarly (besplatni)

Model rada: oblak. Grammarlyjeva vlastita česta pitanja o sigurnosti kažu da se podaci obrađuju na AWS poslužiteljima u Sjedinjenim Državama, šifrirani tijekom prijenosa i u mirovanju, da se anonimizirani i agregirani uzorci sadržaja korisnika mogu koristiti za poboljšanje usluga osim ako korisnik ne odustane, i da upiti generativne UI idu pružateljima velikih jezičnih modela koji možda ne smiju trenirati na sadržaju (https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ).

Jezici: tvrtka je 10. rujna 2025. objavila višejezičnu gramatiku i pravopis za španjolski, francuski, njemački, portugalski i talijanski (https://www.grammarly.com/blog/product/multilingual-support-launch/), a 11. ožujka 2026. proširila gramatiku i pravopis u stvarnom vremenu na 22 jezika, uključujući mađarski i rumunjski, kao betu koja nudi samo ispravak, dok jasnoća i ton slijede (https://www.grammarly.com/blog/product/multilingual-support-in-additional-languages/). U članku se kaže da se kvaliteta još usavršava. Dubina za ro i hu stoga je nedokazana i vjerojatno tanja od engleskog.

Ograničenja besplatnog plana: 100 UI upita mjesečno, osnovna gramatika i pravopis, otkrivanje tona bez promjene tona, bez prepisivanja cijelih rečenica i provjere plagijata **[treća strana: https://eesel.ai/blog/grammarly-pricing, 9. lipnja 2026. i https://costbench.com/software/ai-writing-tools/grammarly/free-plan]**. Pro košta $12 po članu mjesečno uz godišnju naplatu ($144 unaprijed) ili $30 mjesečno uz mjesečnu naplatu **[treća strana]**. Ograničenja broja znakova: nisu pronađena **[neprovjereno]**.

Platforme: proširenje za preglednik, Windows i Mac desktop aplikacije, iOS i Android tipkovnice, Google Docs (materijal agregatora i proizvođača; tvrdnja o tipkovnici s https://costbench.com gore **[treća strana]**).

Aktivnost: novi jezici pokrenuti u rujnu 2025. i ožujku 2026., dakle vrlo aktivan. Pristupačnost: izjava nije provjeravana **[neprovjereno]**.

### 3.4 Microsoft Editor

Model rada: oblak za gramatiku. Microsoftova stranica podrške kaže da u Edgeu utipkani tekst za pravopis i gramatiku ide u Microsoftovu oblak uslugu koja ga ne pohranjuje i briše nakon obrade, da predviđanje teksta sprema utipkane znakove do 30 dana kada je uključeno, i da Edge „Basic” provjera pravopisa radi samo na uređaju (https://support.microsoft.com/en-au/office/welcome-to-the-microsoft-editor-browser-extension-9a5ee6c4-f6b7-4b26-bbca-cd38a8b44d6a). Proširenju je potreban Microsoftov račun.

Jezici: više od 20. Prema Microsoftovoj tablici dostupnosti, među osam izvorno ciljanih jezika (ro, en, fr, es, pt, de, it, hu) engleski, francuski, španjolski, portugalski (obje varijante), njemački, talijanski i mađarski imaju pravopis, gramatiku i usavršavanja, dok rumunjski ima samo pravopis (https://support.microsoft.com/en-au/word/editor-s-spelling-grammar-and-refinement-availability-by-language). To Microsoft Editor čini najjačim postojećim alatom za mađarski među proučavanima i slabijim od ciljanih pravila ERATA za rumunjsku gramatiku.

Besplatno naspram plaćenog: besplatna verzija daje osnovni pravopis i gramatiku; usavršavanja (jasnoća, sažetost, formalnost, vokabular) zahtijevaju Microsoft 365 (https://support.microsoft.com/office/microsoft-editor-checks-grammar-and-more-in-documents-mail-and-the-web-91ecbe1b-d021-4e9e-a82e-abc4cd7163d7). Ograničenja broja znakova: nisu pronađena **[neprovjereno]**. Platforme: ugrađen u Edge, proširenja za Chrome i Edge, Word za web, Word za Windows, Outlook za web. Aktivnost i izjava o pristupačnosti: neprovjereni; Microsoftovi proizvodi općenito objavljuju izvješća o usklađenosti pristupačnosti, ali nijedno nije preuzeto **[neprovjereno]**.

### 3.5 Izvorna provjera pravopisa u Chromeu i Firefoxu (Hunspell)

Chrome ima osnovnu provjeru pravopisa koju osigurava preglednik ili operacijski sustav, koja ne šalje tekst Googleu, i „poboljšanu” provjeru pravopisa koja šalje tekst utipkan u pregledniku Googleu (https://support.google.com/chrome/answer/12027911). Firefox podcrtava nepoznate riječi u višeretčanim tekstualnim poljima pomoću instaliranih rječnika, omogućuje korisnicima dodavanje rječnika i istodobno uključivanje više njih te napominje da za neke jezike rječnik ne dolazi iz licencnih razloga (https://support.mozilla.org/fi/kb/how-do-i-use-firefox-spell-checker). Nijedan ne provjerava gramatiku. Pokrivenost jezika i platformi prati rječnike preglednika i OS-a; stranica Chromea ne navodi jezike **[neprovjereno]**. Oba su besplatna i lokalna (osnovni način) i predstavljaju osnovnu liniju koju ERATA mora nadmašiti po kvaliteti pravopisa. Doseže li vlastiti Hunspell motor ERATA kvalitetu prijedloga izvornog, ovdje nije mjereno.

### 3.6 Vale

Vale je naredbeni linter za prozu pod MIT licencijom za Windows, macOS i Linux, izgrađen na YAML datotekama stilova koje mogu koristiti regularne izraze (https://docs.vale.sh). Ne obavlja opću provjeru gramatike i ne daje vlastite savjete. Podržava neengleske Hunspell rječnike kroz prilagođeno pravilo `spelling`, uz navedeno ograničenje da se direktive `MAP`, `KEY` i `PHONE` ne čitaju za prijedloge (https://docs.vale.sh/guides/hunspell). Verzija 3.22.0 navedena je na pratitelju izdanja s datumom samo kao „2 months ago”, dakle otprilike rujan 2026. **[treća strana; točan datum neprovjeren: https://newreleases.io/project/github/vale-cli/vale/release/v3.22.0]**. Lokalan, podaci ne napuštaju stroj. Nema grafičkog sučelja ni integracije s preglednikom. Nije pronađeno ograničenje broja znakova. Pristupačnost nije primjenjiva u istom smislu; nije provjeravana.

### 3.7 LTeX i LTeX+ (ltex-ls-plus)

LTeX+ je jezični poslužitelj i VS Code proširenje koje primjenjuje LanguageTool na LaTeX, Markdown, Typst, AsciiDoc, Org, Quarto, reStructuredText i druga označavanja, na oko 40 jezika uključujući de, fr, es, pt, it i druge (https://ltex-plus.github.io/ltex-plus/supported-languages.html). Mađarski i rumunjski nisu imenovani u čitljivom dijelu stranice **[neprovjereno]**. Posljednje izdanje 18.7.0 od 13. lipnja 2026., s ugrađenim LanguageTool 6.8 i inkrementalnom ponovnom provjerom odlomaka; 18.7.1 navedeno je kao nadolazeće (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html). Može raditi s ugrađenim provjeravačem ili LanguageTool poslužiteljem i može primati LanguageTool Premium vjerodajnice, pa to napuštaju li podaci stroj ovisi o konfiguraciji; službene stranice nisu izričito navele rad izvan mreže **[neprovjereno]**. Izvorni LTeX projekt opisuje se kao nasljednik napuštenog proširenja, a njegova stranica prikazuje starije brojeve verzija; datum njegova posljednjeg izdanja nije se mogao utvrditi **[neprovjereno]**. Platforme: VS Code, Emacs, Neovim, Sublime, Helix i bilo koji LSP klijent (https://ltex-plus.github.io/ltex-plus/installation-usage.html). Nije alat za preglednik, pa se s ERATA preklapa samo kroz zajedničko korištenje motora izvan mreže.

### 3.8 Ginger i Reverso

Reversova provjera gramatike navedena je kao pokrivanje engleskog, španjolskog, francuskog i talijanskog (prijevod 28 jezika), s besplatnim aplikacijama za Mac, Windows, iOS i Android i proširenjima za Chrome, Edge i Firefox; besplatna razina ograničava duljinu teksta i broj dokumenata bez objavljenih brojki na korištenoj stranici; pregledano 13. rujna 2026. **[treća strana: https://tooldirectory.ai/tools/reverso]**. Koliko se može zaključiti, temelji se na oblaku; politika privatnosti nije čitana **[neprovjereno]**. Ni rumunjski, ni mađarski, ni njemački, ni portugalski nisu navedeni za Reversovu provjeru gramatike u tom izvoru.

Ginger: zapis u Chromeu kaže da prijevod pokriva 40 ili više jezika i da Ginger „ne pohranjuje nikakve osobne podatke” (https://chrome.google.com/webstore/detail/ginger-ai-grammar-spell-c/kdfieneakcjfaiglcfcgkidlkmlijjnh/reviews). Agregator daje Premium po $13,99 mjesečno i besplatni plan s dnevnim ograničenjem ispravaka neobjavljene veličine **[treća strana: https://toolradar.com/tools/ginger-software/pricing]**. Jezici gramatike za Ginger nisu utvrđeni **[neprovjereno]**, kao ni datum njegova posljednjeg izdanja.

## 4. Dubina po jezicima za osam izvorno ciljanih jezika

| Jezik | ERATA 0.5 | LanguageTool | Harper | Grammarly | Microsoft Editor | Izvorni preglednik | LTeX+ |
|---|---|---|---|---|---|---|---|
| ro | Ugrađeni Hunspell (oko 181 tisuća unosa u rječniku), 18 objekata pravila, obnova dijakritika | 457 XML pravila, bez promjena pravila u 6 mjeseci (snimka 6.6); nije u preoblikovanju | N | Beta, samo ispravak (ožu. 2026.) | Samo pravopis | Pravopis ako je rječnik instaliran | Uključen preko LanguageToola, dubina kao LT |
| en | Ugrađeni US i GB (oko 50 tisuća unosa u US datoteci), 5 objekata pravila | 6074 XML pravila plus 686 parova zamjene (LT 6.6) | Da, duboko i brzo, broj nije objavljen | Da, najjači | Da | Pravopis | Da |
| fr | Ugrađen (oko 85 tisuća unosa), 5 objekata pravila, pravila razmaka, dijakritici | 6984 XML pravila | N | Da (od ruj. 2025.) | Da | Pravopis | Da |
| es | Ugrađen (oko 58 tisuća unosa), 3 objekta pravila, obrnuti znakovi, dijakritici | 1644 XML pravila | N | Da | Da | Pravopis | Da |
| pt | Ugrađen (najveći rječnik, oko 312 tisuća unosa; BR i PT), 2 objekta pravila | 2919 XML pravila, vrlo aktivan | N | Da | Da (BR i PT) | Pravopis | Da |
| de | Ugrađen (oko 258 tisuća unosa, GPL), 13 objekata pravila | 5224 XML pravila | N | Da | Da | Pravopis | Da |
| it | Ugrađen (oko 95 tisuća unosa, GPL), 11 objekata pravila | 141 XML pravilo, bez promjena pravila u 6 mjeseci (snimka 6.6) | N | Da | Da | Pravopis | Da |
| hu | Ugrađen (oko 98 tisuća unosa, odabran MPL-2.0), 12 objekata pravila; prepoznavanje jezika uključeno; nije ocijenjen na stvarnim tekstovima | Nije u jezičnoj tablici | N | Beta, samo ispravak | Pravopis, gramatika, usavršavanja | Pravopis ako je rječnik instaliran | Nepotvrđeno |

Veličine rječnika ERATA su sirovi brojevi redaka `.dic` datoteka i nisu mjera ispravnosti. Preostalih 19 jezika (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy, eo, la) ovdje se ne uspoređuju: bili su izvan izvornog opsega i pokrivenost konkurenata za njih nije istraživana. Brojevi konkurenata su vlastita statistika projekta za snimku iz 2025. (odjeljak 3.1).

## 5. Gdje ERATA gubi

Najslabija točka ERATA je sirova gramatička pokrivenost. S oko 270 ručno napisanih objekata pravila raspoređenih na 27 jezika (od 2 do 18 po jeziku, i samo 2 do 5 u en, es, fr i pt), ne može se mjeriti s motorima koji imaju tisuće pravila po većem jeziku, a njezin vlastiti README priznaje da ima manje gramatičkih pravila od uhodanih provjeravača. Čak i u engleskom, gdje je njezin skup pravila (pet objekata) najtanji u odnosu na tržište, suočava se s Harperom, besplatnim lokalnim konkurentom u vrlo aktivnom razvoju, i s Grammarlyjem. Jezici dodani u 0.4.0 i 0.5.0 pokriveni su uglavnom rječničkim pravopisom i nekoliko tipografskih i gramatičkih provjera, a tri od njih (krimskotatarski, rusinski, romski) samo djelomičnim popisima riječi sa zadano isključenim pravopisom; Microsoft Editor i Grammarlyjeva beta pokrivaju nekoliko tih jezika i mađarski s mnogo većom dubinom.

Što se tiče UI-ja i stila, ERATA nudi samo dva stilska pravila, ocjenu čitljivosti nalik Fleschovoj i opcionalno prepisivanje koje korisnik mora sam povezati s modelom na localhostu. Grammarly, LanguageTool Premium i Microsoft 365 Editor nude jasnoću, ton, sažetost i prepisivanje jednim klikom unutar provjeravača bez postavljanja. Putanja prepisivanja u ERATA zahtijeva da korisnik pokrene vlastiti motor zaključivanja, što je stvarna prepreka za netehničku publiku koja bi inače cijenila alat s prioritetom privatnosti.

Statistički sloj nedostaje. Pretraga izvornog koda za logikom n-grama, učestalosti ili parova zamjene nije dala ništa. LanguageTool izvješćuje podatke o parovima zamjene (686 parova za engleski u snimci iz 2025.), koji hvataju pogreške u stvarnim riječima poput there/their, nevidljive Hunspellu, a regularna ih pravila pokrivaju samo za ručno odabrane fraze. ERATA također nema rangiranje po učestalosti riječi za pravopisne prijedloge, pa redoslijed prijedloga ovisi samo o heuristikama cijene izmjene, a postotak pogodaka na prvoj poziciji nije mjeren u odnosu na izvorne pravopisne provjere preglednika.

Nema učenja iz konteksta. Grammarly i ostali prilagođavaju se korisnikovim prihvaćenim i zanemarenim prijedlozima, rječniku domene i timskim stilskim vodičima. ERATA ima osobni rječnik i vlastita regularna pravila, koja su ručna. LanguageTool Premium nudi osobni stilski vodič s CSV uvozom; ERATA ima uređivač regularnih pravila, ali ništa nalik zajedničkoj timskoj konfiguraciji.

Pokrivenost površina je uska. Nema podrške za Google Docs (canvas uređivač, kako README priznaje), nema mobilne podrške, nema desktop ni sustavne integracije, i nema dodatka za Word, Outlook ili e-poštu. Safari je netestiran, a automatizirani testovi izvode se samo na Chromiumu. Status distribucije u trgovinama proširenja nije dokumentiran u repozitoriju, pa su uočljivost, automatsko ažuriranje i pregled trgovine otvorena pitanja.

Postoji i jaz u dokazima. Preciznost, odziv i lažni alarmi postoje samo za skupove za procjenu koje je napisao autor (`npm run eval`), ne za neovisan korpus; nije pronađena vanjska revizija pristupačnosti; a projekt je star nekoliko dana (prva izdanja datiraju od 18. studenoga 2026.), pa nema bazu korisnika, povijest problema ni povijest održavanja, što je važno za alate na koje se korisnici oslanjaju svakodnevno. Svi prijevodi sučelja i dokumentacije osim osam osnovnih jezika nepregledani su strojni prijevodi, a 30 ugrađenih rječnika su podaci trećih strana pod vlastitim licencijama, nekoliko samo pod GPL-om, koje ponovni korisnik mora poštovati; paket proširenja je oko 37 MB komprimiran.

## 6. Gdje ERATA pobjeđuje

Najjači argument ERATA je arhitektonska privatnost. Nema poslužitelj, račun, telemetriju niti mrežnu dozvolu osim opcionalne, zadano isključene krajnje točke za prepisivanje na localhostu (PRIVACY.md). LanguageTool, Grammarly i Microsoft Editor svi šalju tekst u oblake proizvođača, a politika LanguageToola otkriva prikupljanje sadržaja i metapodataka na razini proširenja, ponovnu reprodukciju sesija, analitiku i neodređen rok zadržavanja. Samo Harper i Vale među konkurentima zadovoljavaju ovo svojstvo, pri čemu Harper pokriva samo engleski, a Vale je alat za programere.

Druga prednost je kombinacija jezika s radom izvan mreže. Među lokalnim alatima Harper pokriva samo engleski; izvorna provjera pravopisa u preglednicima pokriva pravopis na mnogim jezicima bez gramatike; Vale zahtijeva postavljanje. ERATA je jedini razmatrani proizvod koji pruža lokalni pravopis plus ciljana pravila za rumunjski, francuski, španjolski, portugalski i engleski, i lokalni rječnički pravopis za ukupno 27 jezika, u proširenju za preglednik. Za rumunjski posebno, stranica projekta LanguageTool ne pokazuje nedavne promjene pravila za taj jezik, a Microsoft Editor nudi samo pravopis, pa namjenska pravila ERATA (sedilja naspram zareza ispod, „să/sa”, „într-un”, „între 5 și 10”, zarezi ispred „dar/însă”, pleonazmi, klitici, „iar/i-ar”) odgovaraju na nišu koju postojeći igrači slabo opslužuju. Obnova dijakritika za ro, fr, es i pt značajka je koju ne oglašava nijedan drugi proizvod dokumentiran u ovoj studiji, iako odsutnost nije iscrpno provjerena za svakog konkurenta.

Treće, ERATA je oslobođena cjenovnih i ograničenjskih turbulencija oko LanguageToola, čije se vlastite stranice ne slažu o besplatnim ograničenjima od 2000 do 20 000 znakova i čije proširenje sada možda zahtijeva pretplatu. ERATA nema ograničenje u korisničkom dizajnu, ali pozadinska skripta skraćuje tekst koji provjerava na 80 000 znakova (extension/background.js), što je i dalje daleko iznad besplatnih ograničenja LanguageToola i usporedivo s LanguageTool Premiumom, a performanse na velikom tekstu nisu testirane. Četvrto, proširivost je neuobičajena: korisnici mogu uvesti bilo koji Hunspell rječnik, pisati regularna pravila, postaviti prekidače po stranici te uvoziti ili izvoziti postavke, kombinaciju koja se inače nalazi samo u Valeu, koji nema sučelje u pregledniku. Peto, pristupačne oznake (valovito, puno, isprekidano, točkasto podcrtavanje) i nenametljiv sloj koji ne mijenja DOM stranice izričiti su ciljevi dizajna; nije pronađena nijedna tvrdnja konkurenata o pristupačnosti, ali vlastita pristupačnost ERATA nije neovisno revidirana. Naposljetku, MIT licencija za kôd (ugrađeni rječnici zadržavaju vlastite licencije) i dokumentirani clean-room postupak olakšavaju ponovnu uporabu u javnom sektoru, na primjer u provjerama nabave gdje oblak usluge gramatike nisu dopuštene.

## 7. Prioritizirani jazovi koje treba zatvoriti (najviše 15)

Ljestvica napora: S su dani, M su tjedni, L su mjeseci. Redoslijed odražava utjecaj na izjavljeno obećanje proizvoda (lokalno, višejezično, duboki rumunjski) i na vjerodostojnost.

1. Izgraditi korpus za procjenu i objaviti preciznost, odziv i stope lažnih pozitiva po jeziku (prvo ro, en, fr, es, pt), uključujući usporedbu s osnovnom linijom samo s Hunspellom. Bez toga je svaka tvrdnja gore neizmjerena. Napor M.
2. Proširiti pokrivenost gramatičkim pravilima u ciljanim jezicima, počevši od najčešćih stvarnih pogrešaka u ro, zatim en, fr, es, pt, koristeći samo izvorne izvore (istraživanje korpusa, službeni pravopisni priručnici, gramatički priručnici). Napor L, kontinuirano.
3. Dodati statistički sloj za pogreške u stvarnim riječima: parove zamjene i kompaktan n-gram ili model učestalosti riječi po jeziku, izgrađen iz slobodno licenciranih korpusa, i koristiti učestalost riječi za rangiranje pravopisnih prijedloga. Napor L.
4. Mađarski: učinjeno u 0.5.0 (ugrađeni rječnik, prepoznavanje jezika i paket od 12 objekata pravila); ostaje procjena na stvarnim tekstovima. Napor S.
5. Njemački i talijanski: rječnici ugrađeni pod svojim GPL licencijama, a paketi pravila prošireni na 13 i 11 objekata pravila u 0.5.0; ostaju procjena i dodatna pravila. Napor M.
6. Podrška za Google Docs, na primjer kroz izvoz teksta dokumenta ili način pristupačnog DOM-a ako postoji, provjerena prema načinu na koji to radi Harper (njegov mehanizam ovdje je neprovjeren). Napor L.
7. Mobilni: procijeniti podršku za proširenja u Firefoxu za Android i Safari iOS izgradnju; pokrenuti i dokumentirati Safari putanju koja je trenutno označena kao netestirana. Napor M do L.
8. Provjere stila i jasnoće kojima UI nije potreban: pasiv, razvlačenje, nominalizacija, varijante duljine rečenica po jeziku, ponavljajući počeci rečenica, popisi inkluzivnog jezika kao opcionalni paketi. Napor M.
9. Olakšati opcionalno lokalno prepisivanje pomoću LLM-a: vođeno postavljanje za uobičajena lokalna okruženja, predlošci upita po jeziku i opcionalni model u pregledniku kako localhost poslužitelj ne bi bio obavezan. Napor M do L.
10. Učenje iz konteksta koje ostaje lokalno: pamtiti prihvaćene i zanemarene prijedloge po stranici i po polju, ponuditi dodavanje čestih nepoznatih riječi u osobni rječnik i skupove pravila po domeni. Napor M.
11. Djeljivi paketi pravila i timska konfiguracija: potpisan, verzioniran format uvoza za vlastita pravila i rječnike, po funkciji usporediv s Vale stilovima ili stilskim vodičem s CSV uvozom, plus primjena putem upravljanih politika za organizacije. Napor M.
12. Automatizacija testova između preglednika za Firefox i, gdje je moguće, Safari u CI-ju, te regresijski skup iz korpusa za procjenu. Napor S do M.
13. Neovisan pregled pristupačnosti (čitači zaslona koji najavljuju probleme, ispravljanje samo tipkovnicom, kontrast oznaka, način visokog kontrasta) i objava izjave o usklađenosti. Napor S do M.
14. Distribucija u trgovinama i znakovi povjerenja: objava u Chrome Web Storeu, Edge Add-ons i Firefox Add-ons, uz ponovljive izgradnje i javni ritam dnevnika promjena. Napor S.
15. Opcionalni jezični poslužitelj ili naredbeni frontend koji ponovno koristi jezgru, kako bi mogao služiti uređivačima i cjevovodima dokumentacije, području u kojem su LTeX+ i Vale uhodani. Napor M.

## 8. Stavke koje nisu mogle biti provjerene

Aktualne cijene LanguageTool Premiuma i Grammarly Proa; točna besplatna i Premium ograničenja broja znakova LanguageToola; radi li LanguageTool proširenje za preglednik i dalje bez pretplate; broj pravila Harpera i njegova točna podrška za Google Docs; brojevi pravila LanguageToola za 2026.; datum Valea 3.22.0 i posljednjih izdanja Gingera i Reversa; sve izjave o pristupačnosti konkurenata; jezici gramatike i uvjeti privatnosti Reversa i Gingera; provjerava li LTeX+ mađarski i rumunjski i kako se ponaša potpuno izvan mreže; te kvaliteta prijedloga same ERATA, njezina stopa lažnih pozitiva i ponašanje na 27 ugrađenih rječnika izvan autorovih vlastitih skupova za procjenu.
