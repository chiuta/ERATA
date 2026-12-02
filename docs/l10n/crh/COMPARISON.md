# ERATA 0.5 alternativlerge qarşı: raqip tutuşturuv

[English](../../COMPARISON.md) · [Română](../ro/COMPARISON.md) · [Français](../fr/COMPARISON.md) · [Italiano](../it/COMPARISON.md) · [Español](../es/COMPARISON.md) · [Português](../pt/COMPARISON.md) · [Deutsch](../de/COMPARISON.md) · [Magyar](../hu/COMPARISON.md) · [Українська](../uk/COMPARISON.md) · [Türkçe](../tr/COMPARISON.md) · **Qırımtatarca** · [Русский](../ru/COMPARISON.md) · [Српски](../sr/COMPARISON.md) · [Slovenčina](../sk/COMPARISON.md) · [Български](../bg/COMPARISON.md) · [Hrvatski](../hr/COMPARISON.md) · [Ελληνικά](../el/COMPARISON.md) · [ייִדיש](../yi/COMPARISON.md) · [Čeština](../cs/COMPARISON.md) · [Polski](../pl/COMPARISON.md) · [Հայերեն](../hy/COMPARISON.md) · [Русиньскый](../rue/COMPARISON.md) · [Shqip](../sq/COMPARISON.md) · [Македонски](../mk/COMPARISON.md) · [Romani](../rmy/COMPARISON.md) · [Esperanto](../eo/COMPARISON.md) · [Latina](../la/COMPARISON.md)

Versiya: 0.5.1 · Soñki yañartuv: 28 noyabr 2026

2026 senesi noyabrniñ 18'inde ERATA 0.3 içün azırlanğan ve 2026 senesi noyabrniñ 28'inde ERATA 0.5.0 içün yañartılğan: tek ERATA aqqındaki beyanlar yañartıldı, raqiplerge ait faktlar ise 2026-11-18'de toplanğanlar olıp yañıdan tekşerilmedi. Bütün web menbalarına 2026-11-18'de baş urıldı ve tek açıq mahsulat saifeleri, vesiqalar, baa saifeleri, mahremiyet siyasetleri ve keñeytme mağazası listelemeleri qullanıldı. LanguageTool'nıñ iç bir menba kodu ya da qaide fayli açılmadı (clean-room çeklemesi, bax: CLEANROOM.md). Bir fakt tek üçünci taraf agregatorında tapılğan olsa, **[3. taraf]** dep işaretlendi; menbalar qarşılıqlı çelişse ya da iç bir şey tapılmasa, **[tekşerilmegen]** dep işaretlendi. ERATA aqqındaki sanlar `chiuta/ERATA` deposını saymaqtan alındı ve köstergen yerlerde taxminiydir.

## 1. Usul ve tenbihler

ERATA'nıñ öz sanları mahalliy olaraq 2026 senesi noyabrniñ 28'inde (versiya 0.5.0) ölçülgen: `src/core/rules/` 27 tilde 269 tilge has qaide obyektini qayd ete (meselâ ro 18, bg 14, de 13, hu 12, it 11, en 5, fr 5, es 3, pt 2), bundan ğayrı `src/core/style.js` içinde 12 tilden bağımsız qaide ve 2 üslüp qaidesi. Bu obyektlerniñ çoqusı bir qaç regex nümüneni birleştirgen «cedvel qaideleri»dir, şuña köre obyekt sanı ne nümüneler sanıdır, ne de saviye ölçüsidir; 0.3'niñ yüzge yaqın tekşerüv taxmini bu sanavnen almaştırıla, o da daa auditsiz. Paketke kirsetilgen Hunspell luğatları şimdi 27 tilniñ episi içün bar (`dict/meta.json`; 30 luğat fayli), amma olardan üçü (crh, rmy, rue) ögden belgilengen alda söndürilgen imlâlı qısmiy söz listeleridir, ve çoqusı öz lisenziyalı üçünci taraf malümatıdır, bazıları tek GPL'dir (`dict/LICENSES.md`). Til añıqlavıcı 27 tilniñ episini qapsay.

Raqip qaide sanlarını satıcılar deyerli iç vaqıt çıqarmaylar. LanguageTool motoru içün tapılğan yekâne açıq til başına statistika proyektniñ vesiqa saifesindendir ve LanguageTool 6.6'nı (2025 senesi martnıñ 27'si) tasvirley, yani taxminen 20 ay eskidir. Aşağıdaki er raqip sanını bügün bar olğannıñ aşağı çegi ve körüntü olaraq, aqiqiy sayım degil, qabul etiñiz.

Dalil saviyesi aqqında añdatma: LanguageTool içün bedava saviye çekleri ve Premium baaları menbalar arasında çelişe (bax: 3.1 bölüm). Grammarly, Ginger ve Reverso baaları çoqusı üçünci taraf agregatorlarındandır, çünki resmiy baa saifeleri tedqiqat vastalarında yüklenmedi.

## 2. Hülasa matritsası

Añlatma: Y = ebet, N = yoq, P = qısmen, ? = tekşerilmegen.

| İmkân | ERATA 0.5 | LanguageTool Free | LanguageTool Premium | Harper | Grammarly Free | Microsoft Editor | Chrome/Firefox tuvğan | Vale | Ginger / Reverso | LTeX+ (ltex-ls-plus) |
|---|---|---|---|---|---|---|---|---|---|---|
| Tamamen mahalliy işley | Y | N ögden belgilengen alda (web tekşerüv) | N ögden belgilengen alda | Y | N | N grammatika içün; imlâ mahalliy tek Edge «Basic» rejiminde | Y esas imlâ içün; N Chrome «Enhanced» içün | Y | N | P (paketke kirsetilgen motor mümkün; mahzanlı API ihtiyariy) [tafsilât tekşerilmegen] |
| Metin cihazdan çıqa | Yoq (tek ihtiyariy localhost qayta ifade) | Ebet, satıcı serverlerine | Ebet | Yoq | Ebet (AWS, ABŞ) | Ebet (Microsoft bulutı) | Yoq (esas); ebet (Chrome enhanced) | Yoq | Ebet | Paketke kirsetilgen ise yoq; mahzanlı API saylansa ebet |
| Hesap kerek | Yoq | Web sayt içün yoq; keñeytme saifesi tek Premium dey | Ebet | Yoq | Ebet | Microsoft hesabı | Yoq | Yoq | İmkânlarnıñ çoqusı içün ebet ? | Yoq |
| Brauzer keñeytmesi | Y (Chromium, Firefox; Safari sınalmağan) | Tek sayt; keñeytme, aytıluvına köre, tek Premium | Y | Y (Chrome, Firefox, Edge) | Y | Y (Chrome, Edge) | Ögden kirsetilgen | N | Y | N (redaktorlar) |
| Google Docs | N | N | Y (add-on) | P: çıqarılış añdatmaları Google Docs tüzetüvlerini añdıra [tereñlik tekşerilmegen] | Y | N ? | N | N | N ? | N |
| Mobil | N | iOS ilovesi | iOS ilovesi, qalğanı ? | N | Y (klaviaturalar) | Microsoft ilovelerinen ? | OS imlâsı | N | Y (Reverso ilovelerı) | N |
| Masaüstü ilovelerı | N | Windows/macOS ilovelerı | oşağan | macOS ilovesi | Windows/macOS | Word | yoq | CLI | Y | redaktorlar vastasınen |
| Abzas başına tilni añıqlav | Y | Y ? | Y ? | N (tek ingilizce) | ? | ? | N | N | ? | P (18.7.0'da «auto» rejimi) |
| Diakritikalarnı qaytarıv | Y (ro, fr, es, pt) | N ? | N ? | N | N ? | N ? | N | N | N ? | N |
| Öz regex qaideleri | Y | N (Premium'da üslüp rehberi bar) | Y (Personal Style Guide, CSV import) | N ? | N | N | N | Y (YAML, regex) | N | LanguageTool sazlavı vastasınen |
| Hunspell luğatları import etüv | Y | N | N | N | N | N | Y (qurulabilir luğatlar) | Y | N | N ? |
| LLM / AI qayta ifade | İhtiyariy, tek mahalliy, ögden belgilengen alda söndürilgen | kününe 3–5 (menbalar farqlı) | Sınırsız parafraz | N (açıq olaraq LLM yoq) | ayına 100 soratuv (Free) | Yahşılatuvlar Microsoft 365 talap ete | N | N | Y | N |
| Açıq menba kodu | Y (Apache-2.0) | Motor Y; keñeytme N | oşağan | Y (Apache-2.0) | N | N | Y (brauzerler) | Y (MIT) | N | Y |
| Qıymet | Bedava | Bedava (çeklengen) | Bax: 3.1 | Bedava | Bedava; Pro bax: 3.4 | Esas bedava; yahşılatuvlar içün M365 | Bedava | Bedava | Bax: 3.8 | Bedava |

## 3. Mahsulat başına bulguvlar

### 3.1 LanguageTool (bedava ve Premium)

İş modeli: ögden belgilengen alda bulut. Chrome Web Store listelemesi (versiya 11.5.0, 2026 senesi oktyabrniñ 21'inde yañartılğan, taxminen 2 000 000 qullanıcı, baalav 3,3) metin ögden belgilengen alda şifrelengen bağlantı ile languagetool.org'ğa yiberile dey ve çalıştıruvcınıñ şahsiy muabbet, web sayt mündericesi ve qullanıcı faaliyetini toplağanını beyan etkenini ayta. Menba: https://chromewebstore.google.com/detail/ai-grammar-checker-paraph/oldceeleldhonbafppcapldpdifcinji (baş urılğan 2026-11-18). Öz serveri yürsetmek mümkün ve keñeytme oña yönelte bile, amma bir üçünci taraf tenqidi öz server tek esas qaidelerni ihtiva ete dey **[3. taraf, https://hackceleration.com/labs/switch/languagetool]**.

Qaysı malümat çıqa: mahremiyet siyaseti (https://languagetool.org/legal/privacy, baş urılğan 2026-11-18) kirsetilgen metinni ve IP, qullanıcı ID'si ve menba URL'si kibi meta malümatnı işley, brauzer keñeytmeleri seans devrinde ziyaret etilgen saytlarnıñ mündericesini ve meta malümatını toplay bile, saqlav «ticariy mantıqlı müddet» olıp belli bir müddet köstermey, ve satıcınıñ öz saytlarında session-replay ve analitika vastaları qullanıla dey. O, ayrıca LanguageTool qullanıcı kirişleri satıcınıñ modellerini oqutmaq içün qullanılmay dey. Siyaset AB malümat yerleşüvini añdırmay ve EEA tışındaki işleme içün ketirüv teminatlarına işaret ete.

Keñeytme erişimi aqqında mühim ve çezilmegen çelişme: resmiy yardım maqalesi brauzer keñeytmesi şimdi tek Premium abunecilerge mevcut ve bedava qullanıcılar web Grammar Checker ve Paraphrasing Tool'nı saqlay dey (https://help.languagetool.org/hc/en-us/articles/39254502438551). Aynı kün alınğan Chrome Web Store metini «No account is needed to use this extension» dey. Üçünci taraf tenqidi keñeytme 2026'da aniq tarihsız tek Premium olğanını ayta **[3. taraf]**. ERATA müellifi bunı ğüncel keñeytmeni qurıp tekşermeli, çünki bu bedava, mahalliy alternativ içün bazarnıñ eñ ilgeri yaramlı yekâne faktıdır.

Simvol çekleri, episi çelişken **[tekşerilmegen]**: Premium saifesi (https://languagetool.org/premium) saha başına 2 000 simvol (bedava) ve 150 000 (Premium) köstere; resmiy yardım maqalesi 10 000 ve 100 000 köstere (https://help.languagetool.org/en/articles/307894-what-is-the-difference-between-the-free-version-of-languagetool-and-languagetool-premium); bir yükletme listelemesi 10 000 ve 40 000 köstere (https://www.majorgeeks.com/files/details/languagetool.html); bir agregator 20 000 ve 150 000 köstere **[3. taraf]**. Eñ ihtimal añlatma, çeklerniñ yüz (web sayt, keñeytme, API) boyunca farqlı olğanı ve vaqıt içinde deñişkeni, amma bu tasdiqlanmadı.

Baa: resmiy baa sanları yüklenmedi. Agregatorlar yılına $69,90 ve ayına $24,90 bere **[3. taraf]**, bir digeri ayına $4,99 bere **[3. taraf]**; bir yükletme listelemesi yılına $69,90 bere (majorgeeks, yuqarıda). Canlı saifeni tekşermeden baa keltirmeñiz.

Tiller ve tereñlik: satıcı 30 ya da daa çoq til dey, ingilizce, almanca, fransuzca, ispanca, felemenkçe, lehçe ve portugalcanı qapsağan kenişletilgen Premium tekşerüvlerinen (https://languagetool.org/premium). Onıñ til desteği maqalesi (13 iyun 2025'te neşir etilgen, 10 mart 2026'da qaytadan baqılğan) italyan ve rumın tillerini tek «also supported» olaraq saya ve qayta ifade olarnı qapsamay dey (https://languagetool.org/insights/post/product-languages-supported/). Macar tili orada añdırılmay ve proyektniñ til cedvelinde yoq. O cedvel (https://dev.languagetool.org/languages, LanguageTool 6.6, 2025 mart) XML qaide sanlarını bere: rumın 457, italyan 141, alman 5 224, fransuz 6 984, ispan 1 644, portugal 2 919, ingiliz 6 074, ve rumın ile italyan tilleri içün soñki altı ayda qaide deñişmesi köstermey («Activity» sütunı; saifeniñ özünde «inactive» işareti yoq). Bular satıcı proyektiniñ statistikalarıdır, saviye ölçüleri degil, amma olar ERATA'nıñ 27 tilniñ episi içün 269 tilge mahsus qaide obyektinen masştab farqını köstere. Rumın tili içün bile, anda LanguageTool, aytıluvına köre, toqtağan, onıñ 457 qaidesi ERATA'nıñ 18 qaide obyektinden pek çoq, şuña köre ERATA'nıñ rumın tilindeki üstünligi sanda degil, maqsatlı qaidelerde ve diakritikalarda.

Platformalar: Chrome, Edge, Firefox, Opera, Safari içün brauzer add-on'ları; e-poçta add-on'ları (Gmail, Outlook beta, Apple Mail, Thunderbird); Google Docs, Word, Pages, LibreOffice; Windows, macOS ve iOS ilovelerı (https://languagetool.org/premium).

Proyekt faaliyeti: keñeytme listelemesi versiya 11.5.0'nı 2026 senesi oktyabrniñ 21'inde köstere (mağaza bağlantısı yuqarıda). Açıq menbalı motor içün çalıştıruvcı yol xaritası saifesi onıñ listelegen soñki nomeralı çıqarılışı 6.6 (2025 senesi martnıñ 27'si) ve o vaqıttan berli proyekt yañı nomeralı ZIP fayllarsız künlük snapshot'lar qullana dey (https://dev.languagetool.org/roadmap). Bununlaberaber LTeX+ çıqarılış añdatmaları paketke kirsetilgen LanguageTool 6.7'ge (2025 oktyabr) ve 6.8'ge (2026 iyun) işaret ete (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html), şuña köre motor añlaşıla ki daa yaşay. Saife çelişmesi **[tekşerilmegen]** dep işaretlendi.

Erişilebilirlik: erişilebilirlik beyanatı ya da uyğunlıq iddiası tapılmadı **[tekşerilmegen]**.

### 3.2 Harper

İş modeli: tamamen mahalliy; sayt tekşerüv cihazda yürsetile, telemetriya yoq, LLM yoq ve malümat cihazdan asla çıqmay dey (https://writewithharper.com/). Chrome mağazası listelemesi çalıştıruvcı malümat toplamaycaq ya da qullanmaycaq dey; Firefox'taki ruhsetler tabs ve bütün saytlarnıñ malümatıdır (https://addons.mozilla.org/en-GB/firefox/addon/private-grammar-checker-harper).

Tiller: tek ingilizce (ABŞ, Büyük Britaniya, Kanada, Avstraliya, Hind); diger tiller kelecek maqsat olaraq tasvirlene. Şuña köre Harper ro/fr/es/pt/de/it/hu içün iç bir şey teklif etmey. Qaide sanı: neşir etilmey (https://www.everydev.ai/tools/harper bunı ayta) **[tekşerilmegen]**.

Çekler: belli simvol çegi yoq; satıcı 10 ms'den az teklifler iddia ete.

Baa: bedava, Apache-2.0.

Platformalar: macOS masaüstü ilovesi, Chrome, Edge ve Firefox keñeytmeleri, VS Code, Obsidian, Neovim, Zed, WordPress, Emacs/Helix/Sublime sazlavları, til serveri, JavaScript kitaphanesi ve Rust crate (https://writewithharper.com/). v3.1.0 çıqarılış añdatmaları Google Docs işlevi ve WordPress Gutenberg yahşılatuvlarını añdıra (https://newreleases.io/project/github/Automattic/harper/release/v3.1.0), şuña köre Google Docs, ihtimal, keñeytme vastasınen destekleney, amma satıcınıñ iç bir saifesi bunı tasdiqlamay **[tekşerilmegen]**.

Faaliyet: Chrome Web Store ve Firefox listelemelerinde versiya 3.2.0, 2026 senesi noyabrniñ 13'inde yañartılğan, taxminen 30 000 Chrome ve 6 242 Firefox qullanıcısı (yuqarıdaki bağlantılar ve https://chromewebstore.google.com/detail/private-grammar-checking/lodbfhdipoipcjmlebjbgmmgekckhpfb). Pek faal.

Erişilebilirlik: iç bir şey tapılmadı **[tekşerilmegen]**.

### 3.3 Grammarly (bedava)

İş modeli: bulut. Grammarly'niñ öz emniyet FAQ'ı malümat ABŞ'taki AWS serverlerinde işlene, ketirüvde ve saqlavda şifrelene, qullanıcı mündericesiniñ anonimleştirilgen ve toplanğan nümuneleri qullanıcı vazgeçmese hızmetlerni yahşılatmaq içün qullanıla bile ve generativ AI soratuvları mündericede oqutuv yapamağan büyük til modeli temin etkenlerine kete dey (https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ).

Tiller: şirket 2025 senesi sentâbrniñ 10'unda ispanca, fransuzca, almanca, portugalca ve italyanca içün çoq tilli grammatika ve imlâ ilân etti (https://www.grammarly.com/blog/product/multilingual-support-launch/), ve 2026 senesi martnıñ 11'inde real vaqıt grammatika ve imlâni macar ve rumın tilleri daqil 22 tilge kenişletti, tek tüzetüv teklif etken beta olaraq, açıqlıq ve ton soñra kelecek (https://www.grammarly.com/blog/product/multilingual-support-in-additional-languages/). Maqale saviye daa yahşılatıla dey. Şuña köre ro ve hu içün tereñlik isbatlanmağan ve ihtimal ingilizceden ince.

Bedava plan çekleri: ayına 100 AI soratuvı, esas grammatika ve imlâ, ton deñiştirmesiz ton añıqlav, tam cümle qayta yazuvı ya da plagiat tekşerüvi yoq **[3. taraf: https://eesel.ai/blog/grammarly-pricing, 9 iyun 2026 ve https://costbench.com/software/ai-writing-tools/grammarly/free-plan]**. Pro yıllıq töleme ile üyeniñ başına ayına $12 ($144 aldan) ya da aylıq töleme ile ayına $30 **[3. taraf]**. Simvol çekleri: tapılmadı **[tekşerilmegen]**.

Platformalar: brauzer keñeytmesi, Windows ve Mac masaüstü ilovelerı, iOS ve Android klaviaturaları, Google Docs (agregator ve satıcı materialı; klaviatura iddiası https://costbench.com (yuqarıda) **[3. taraf]**).

Faaliyet: 2025 sentâbr ve 2026 mart aylarında yañı til çıqarılışları, şuña köre pek faal. Erişilebilirlik: beyanat tekşerilmedi **[tekşerilmegen]**.

### 3.4 Microsoft Editor

İş modeli: grammatika içün bulut. Microsoft'nıñ destek saifesi Edge'de imlâ ve grammatika içün yazılğan metin Microsoft bulut hızmetine kete, o onı saqlamay ve işlegennen soñ ocaq ete, metin kelecek bildirüvi açıq olğanda yazılğan simvollarnı 30 künge qadar keşley, ve Edge «Basic» imlâ tekşerüvi tek cihazda işley dey (https://support.microsoft.com/en-au/office/welcome-to-the-microsoft-editor-browser-extension-9a5ee6c4-f6b7-4b26-bbca-cd38a8b44d6a). Keñeytme Microsoft hesabını talap ete.

Tiller: 20'den çoq. Microsoft'nıñ mevcutlıq cedveline köre, aslında maqsat etilgen sekiz tilden (ro, en, fr, es, pt, de, it, hu) ingilizce, fransuzca, ispanca, portugalca (eki variant), almanca, italyanca ve macarca imlâ, grammatika ve yahşılatuvlarğa saip, rumınca ise tek imlâğa (https://support.microsoft.com/en-au/word/editor-s-spelling-grammar-and-refinement-availability-by-language). Bu Microsoft Editor'nı tedqiq etilgen vastalar arasında macar tili içün eñ küçlü mevcut raqip yapa ve rumın grammatikası içün ERATA'nıñ maqsatlı qaidelerinden zayıf.

Bedava ve tölemeli: bedava esas imlâ ve grammatika bere; yahşılatuvlar (açıqlıq, qısqalıq, resmiylik, lüğat) Microsoft 365 talap ete (https://support.microsoft.com/office/microsoft-editor-checks-grammar-and-more-in-documents-mail-and-the-web-91ecbe1b-d021-4e9e-a82e-abc4cd7163d7). Simvol çekleri: tapılmadı **[tekşerilmegen]**. Platformalar: Edge'de ögden kirsetilgen, Chrome ve Edge keñeytmeleri, Word for the web, Word for Windows, Outlook on the web. Faaliyet ve erişilebilirlik beyanatı: tekşerilmedi; Microsoft mahsulatları adetince erişilebilirlik uyğunlıq raporları neşir ete, amma biri de alınmadı **[tekşerilmegen]**.

### 3.5 Chrome ve Firefox tuvğan imlâ tekşerüvi (Hunspell)

Chrome'da brauzer ya da operatsiya sistemasınıñ temin etken esas imlâ tekşerüvi bar, o metinni Google'ğa yibermey, ve brauzerde yazılğan metinni Google'ğa yibergen «enhanced» imlâ tekşerüvi (https://support.google.com/chrome/answer/12027911). Firefox çoq satırlı metin qutularında belgisiz sözlerni qurulğan luğatlarnen altını çize, qullanıcılarğa luğat qoşmağa ve bir qaçını bir vaqıtta açmağa izin bere, ve bazı tillerniñ lisenziya sebeplerinden luğatsız kelgenini añdıra (https://support.mozilla.org/fi/kb/how-do-i-use-firefox-spell-checker). İkisi de grammatika yapmay. Tiller ve platforma qapsamı brauzer ve OS luğatlarına tabi; Chrome saifesi tillerni sayamay **[tekşerilmegen]**. İkisi de bedava ve mahalliy (esas rejimde), ve ERATA'nıñ imlâ saviyesinde yeñmesi kerek bazıdır. ERATA'nıñ öz Hunspell motorı tuvğan teklif saviyesine yetip yetmegeni bu yerde ölçülmedi.

### 3.6 Vale

Vale — Windows, macOS ve Linux içün MIT lisenziyalı komanda satırı proza linteridir, regular ifadelerni qullana bilgen YAML üslüp fayllarına dayanğan (https://docs.vale.sh). O umumiy grammatika tekşerüvi yapmay ve öz başına tavsiye bermey. O ingilizce olmağan Hunspell luğatlarını mahsus `spelling` qaidesi vastasınen destekley, `MAP`, `KEY` ve `PHONE` direktivalarınıñ teklifler içün oqulmağanı aytılğan çeklemesinen (https://docs.vale.sh/guides/hunspell). Versiya 3.22.0 çıqarılış izleyicisinde tek «2 months ago» dep tarihlenip listelengen, yani taxminen 2026 sentâbr **[3. taraf; aniq tarih tekşerilmegen: https://newreleases.io/project/github/vale-cli/vale/release/v3.22.0]**. Mahalliy, malümat makineden çıqmay. GUI yoq ve brauzer entegratsiyası yoq. Simvol çegi tapılmadı. Erişilebilirlik bu manada qullanılmay; tekşerilmedi.

### 3.7 LTeX ve LTeX+ (ltex-ls-plus)

LTeX+ — LanguageTool'nı LaTeX, Markdown, Typst, AsciiDoc, Org, Quarto, reStructuredText ve diger belgilemelerge qullanğan til serveri ve VS Code keñeytmesidir, taxminen 40 tilde, de, fr, es, pt, it ve digerlerini de qapsap (https://ltex-plus.github.io/ltex-plus/supported-languages.html). Macar ve rumın tilleri saifeniñ oqulabilgen qısmında añdırılmağan **[tekşerilmegen]**. Soñki çıqarılış 18.7.0, 2026 senesi iyunnıñ 13'ü, LanguageTool 6.8'ni kirsetkenen ve artımlı abzas tekşerüvinen; 18.7.1 kelecek dep listelengen (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html). O paketke kirsetilgen tekşericinen ya da LanguageTool serverinen işley bile ve LanguageTool Premium kimlik malümatını qabul ete bile, şuña köre malümatnıñ cihazdan çıqıp çıqmağanı sazlavğa bağlı; resmiy saifeler oflayn davranışnı açıq aytmağan **[tekşerilmegen]**. Asıl LTeX proyekti özünü terk etilgen keñeytmeniñ vâris olaraq tasvirley ve saytı daa eski versiya nomeralarını köstere; soñki çıqarılış tarihı belgilenmedi **[tekşerilmegen]**. Platformalar: VS Code, Emacs, Neovim, Sublime, Helix ve er qaysı LSP müşteri (https://ltex-plus.github.io/ltex-plus/installation-usage.html). Brauzer vastası degil, şuña köre ERATA ile tek oflayn motorğa ortaq qullanuv vastasınen kesişe.

### 3.8 Ginger ve Reverso

Reverso'nıñ grammatika tekşericisi ingilizce, ispanca, fransuzca ve italyancanı qapsağan dep listelengen (tercüme 28 til), Mac, Windows, iOS ve Android içün bedava ilovelerınen ve Chrome, Edge ve Firefox keñeytmeleri ilen; bedava saviye metin uzunlığını ve vesiqa hacmini qullanılğan saifede sanlar belgilenmey çekley; 2026 senesi sentâbrniñ 13'ünde baqılğan **[3. taraf: https://tooldirectory.ai/tools/reverso]**. Çıqarım yapılabilgen qadar bulutqa dayanğan; iç bir mahremiyet siyaseti oqulmadı **[tekşerilmegen]**. O menbada Reverso'nıñ grammatika tekşericisi içün ne rumın, ne macar, ne alman, ne de portugal tili listelenmegen.

Ginger: bir Chrome listelemesi tercüme 40 ya da daa çoq tilni qapsay ve Ginger «doesn't store any personal data» dey (https://chrome.google.com/webstore/detail/ginger-ai-grammar-spell-c/kdfieneakcjfaiglcfcgkidlkmlijjnh/reviews). Bir agregator Premium'nı ayına $13,99 ve neşir etilmegen büyüklikte künlük tüzetüv çekli bedava planı köstere **[3. taraf: https://toolradar.com/tools/ginger-software/pricing]**. Ginger içün grammatika tilleri belgilenmedi **[tekşerilmegen]**, soñki çıqarılış tarihı da belgilenmedi.

## 4. Aslında maqsat etilgen sekiz til içün til tereñligi

| Til | ERATA 0.5 | LanguageTool | Harper | Grammarly | Microsoft Editor | Tuvğan brauzer | LTeX+ |
|---|---|---|---|---|---|---|---|
| ro | Paketke kirsetilgen Hunspell (taxminen 181k luğat yazısı), 18 qaide obyekti, diakritikalarnı qaytarıv | 457 XML qaide, 6 ayda qaide deñişmesi yoq (6.6 snimogı); qayta ifadede yoq | N | Beta, tek tüzetüv (2026 mart) | Tek imlâ | Luğat qurulsa imlâ | LanguageTool vastasınen kirsetilgen, tereñlik LT kibi |
| en | Paketke kirsetilgen US ve GB (US faylında taxminen 50k yazı), 5 qaide obyekti | 6 074 XML qaide ve 686 qarışıqlıq çifti (LT 6.6) | Ebet, tereñ ve tez, sanı neşir etilmey | Ebet, eñ küçlü | Ebet | İmlâ | Ebet |
| fr | Paketke kirsetilgen (taxminen 85k yazı), 5 qaide obyekti, aralıq qaideleri, diakritikalar | 6 984 XML qaide | N | Ebet (2025 sentâbrnen berli) | Ebet | İmlâ | Ebet |
| es | Paketke kirsetilgen (taxminen 58k yazı), 3 qaide obyekti, tersine işaretler, diakritikalar | 1 644 XML qaide | N | Ebet | Ebet | İmlâ | Ebet |
| pt | Paketke kirsetilgen (eñ büyük luğat, taxminen 312k yazı; BR ve PT), 2 qaide obyekti | 2 919 XML qaide, pek faal | N | Ebet | Ebet (BR ve PT) | İmlâ | Ebet |
| de | Paketke kirsetilgen (taxminen 258k yazı, GPL), 13 qaide obyekti | 5 224 XML qaide | N | Ebet | Ebet | İmlâ | Ebet |
| it | Paketke kirsetilgen (taxminen 95k yazı, GPL), 11 qaide obyekti | 141 XML qaide, 6 ayda qaide deñişmesi yoq (6.6 snimogı) | N | Ebet | Ebet | İmlâ | Ebet |
| hu | Paketke kirsetilgen (taxminen 98k yazı, MPL-2.0 saylanğan), 12 qaide obyekti; tilni añıqlav kirsetilgen; aqiqiy metinlerde baalanmağan | Til cedvelinde yoq | N | Beta, tek tüzetüv | İmlâ, grammatika, yahşılatuvlar | Luğat qurulsa imlâ | Tasdiqlanmağan |

ERATA luğat büyüklikleri `.dic` fayllarınıñ ham satır sanlarıdır ve doğrulıq ölçüsi degil. Diger 19 til (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy, eo, la) bu yerde tutuştırılmay: olar asıl kölemden tış edi ve olar içün raqip qapsamı tedqiq etilmedi. Raqip sanları proyektniñ 2025 snapshot'ı içün öz statistikasıdır (3.1 bölüm).

## 5. ERATA qayda yeñile

ERATA'nıñ eñ zayıf noqtası ham grammatika qapsamıdır. 27 tilge yayılğan taxminen 270 qolnen yazılğan qaide obyektinen (til başına 2'den 18'ge qadar, ve en, es, fr ve pt'de tek 2'den 5'ke qadar) o er büyük tilge minglerce qaideli motorlarnen tenleşe bilmey, ve öz README'si de yerleşken tekşericilerge nisbeten az grammatika qaidesi bar dep qabul ete. İngilizcede bile, anda onıñ qaide toplamı (beş qaide obyekti) bazarğa nisbeten eñ ince, o Harper ilen, pek faal inkişaf etken bedava mahalliy raqipnen, ve Grammarly ilen yüzleşe. 0.4.0 ve 0.5.0'da ilâve etilgen tiller çoqusı luğat imlâsı ve bir qaç tipografik ve grammatik tekşerüv ile qapsala, ve olardan üçü (qırımtatar, rusin, romani) tek ögden belgilengen alda söndürilgen imlâlı qısmiy söz listeleri ile; Microsoft Editor ve Grammarly betası bu tillerniñ bazılarını ve macar tilini pek çoq tereñlikle qapsay.

AI ve üslüp tarafında ERATA tek eki üslüp qaidesi, Flesch'ke oşağan oqulabilirlik baalaması ve qullanıcı tarafından localhost modeline bağlanması kerek ihtiyariy qayta yazuv teklif ete. Grammarly, LanguageTool Premium ve Microsoft 365 Editor açıqlıq, ton, qısqalıq ve bir tıqlama qayta yazuvnı tekşerici içinde sazlavsız teklif ete. ERATA'nıñ qayta yazuv yolı qullanıcınıñ öz çıqarım motorını yürsetüvini talap ete, bu mahremiyet-evel vastanı başqa türlü qıymetlendirecek texnik olmağan auditoriya içün aqiqiy tosqunlıqtır.

İstatistik qatlam yoq. Menba kodunda n-gram, çoqluq ya da qarışıqlıq çifti mantıqını qıdıruv iç bir şey tapmadı. LanguageTool qarışıqlıq çifti malümatını haber bere (2025 snapshot'ında ingilizce içün 686 çift), o Hunspell köre bilmegen there/their kibi aqiqiy söz hatalarını tuta ve regex qaideleri olarnı tek qolnen saylanğan ibareler içün qapsay. ERATA'da ayrıca imlâ teklifleri içün söz çoqluğı sıralaması yoq, şuña köre teklif tertibi tek deñiştirüv qıymeti evristikalarına bağlı, ve onıñ birinci pozitsiyadaki isabet ülüşi tuvğan brauzer imlâ tekşericilerine qarşı ölçülmedi.

Mündericeden oquv yoq. Grammarly ve digerleri qullanıcınıñ qabul etken ve etmegen tekliflerine, saha lüğatına ve cemaat üslüp rehberlerine ayaqlaşa. ERATA'nıñ şahsiy luğatı ve öz regex qaideleri bar, olar qolnen. Premium LanguageTool CSV import ile şahsiy üslüp rehberi teklif ete; ERATA'da regex qaide redaktorı bar, amma cemaat ortaq sazlavına benzegen bir şey yoq.

Yüz qapsamı dar. Google Docs desteği yoq (canvas redaktor, README'niñ qabul etkeni kibi), mobil destek yoq, masaüstü ya da sistema ölçüsünde entegratsiya yoq, ve Word, Outlook ya da e-poçta add-in'i yoq. Safari sınalmağan, ve avtomatik sınavlar tek Chromium'da yürsetile. Keñeytme mağazalarındaki dağıtım alı depoda belgilenmegen, şuña köre tapılabilirlik, avtomatik yañartuv ve mağaza tekşerüvi açıq suallerdir.

Ayrıca dalil boşluğı da bar. Aniqlıq, tolulıq ve yañlış alarm sanları tek müellif yazğan baalav toplamları içün bar (`npm run eval`), musteqil korpus içün degil, musteqil erişilebilirlik auditi tapılmadı, ve proyekt künler yaşında (ilk çıqarılışlar 2026 senesi noyabrniñ 18'i tarihlı), şuña köre onıñ qullanıcı bazası, mesele tarihı ve dayanıcılıq izi yoq, bu er kün tayanılğan vastalar içün mühim. Sekiz asıl tilden ğayrı interfeys ve vesiqa tercümeleriniñ episi tekşerilmegen maşina tercümeleri, ve paketke kirsetilgen 30 luğat öz lisenziyalı üçünci taraf malümatıdır, bazıları tek GPL, qaytadan qullanğan olarnı hürmet etmeli; keñeytme paketi ziplengen taxminen 37 MB.

## 6. ERATA qayda yeñe

ERATA'nıñ eñ küçlü delili mimariy mahremiyettir. Onıñ serveri, hesabı, telemetriyası ve ihtiyariy, ögden belgilengen alda söndürilgen localhost qayta yazuv endpoint'inden ğayrı ağ ruhseti yoq (PRIVACY.md). LanguageTool, Grammarly ve Microsoft Editor episi metinni satıcı bulutlarına yibere, ve LanguageTool siyaseti keñeytme saviyesinde mündericeni ve meta malümatnı toplavnı, session replay ve analitikanı ve belgilenmegen saqlav müddetini beyan ete. Harper ve Vale bu hasiyetke uyğun gelgen yekâne raqiplerdir, ve Harper tek ingilizceni qapsay, Vale ise çalıştıruvcı vastasıdır.

İkinci üstünlik tillerniñ oflayn işlev ile birleşmesidir. Mahalliy vastalar arasında Harper tek ingilizceni qapsay; tuvğan brauzer imlâsı grammatikasız çoq tilde imlâni qapsay; Vale sazlav talap ete. ERATA — tedqiq etilgen yekâne mahsulat ki, brauzer keñeytmesinde rumın, fransuz, ispan, portugal ve ingiliz tilleri içün mahalliy imlâni ve maqsatlı qaidelerni, ve toplam 27 til içün mahalliy luğat imlâsını bere. Rumın tili içün aynı zamanda LanguageTool proyekt saifesi bu til içün yaqında qaide deñişmesi köstermey ve Microsoft Editor tek imlâ teklif ete, şuña köre ERATA'nıñ ayrı qaideleri (cedilla qarşı comma-below, «să/sa», «într-un», «între 5 și 10», «dar/însă» aldında vergüller, pleonazmlar, klitikler, «iar/i-ar») mevcutlarnıñ zayıf hızmet etken nişasını qapsay. ro, fr, es ve pt içün diakritikalarnı qaytarıv bu tedqiqatta belgilengen diger mahsulatlardan iç biriniñ ilân etmegen imkânıdır, amma yoqluq er raqip içün tam tekşerilmedi.

Üçünci, ERATA LanguageTool etrafındaki baa ve çek oynaqlığından azattır, onıñ öz saifeleri bedava çeklerde 2 000'den 20 000 simvolğa qadar çelişe ve keñeytmesi şimdi abune talap etüvi mümkün. ERATA'nıñ qullanıcıya körünüvli dizaynında çegi yoq, amma fon skripti tekşerilgen metinni 80 000 simvolda keser (extension/background.js), bu LanguageTool'nıñ bedava çeklerinden pek yuqarı ve LanguageTool Premium ile yaqın, ve büyük metin deverimi sınalmağan. Dördünci, kenişletilebilirlik adetten tış: qullanıcılar er qaysı Hunspell luğatını import ete, regex qaideleri yaza, saytqa has qapaçıqlar qoya ve ayarlarnı import ya da eksport ete bile, bu birleşme başqa yerde tek Vale'de bar, onıñ ise brauzer interfeysi yoq. Beşinci, erişilebilir işaretler (dalğalı, tam, tireli, noqtalı altı çizgiler) ve saifeniñ DOM'unı deñiştirmegen, tıqıştırmağan örtük açıq dizayn maqsatlarıdır; raqip erişilebilirlik iddiası tapılmadı, amma ERATA'nıñ öz erişilebilirligi musteqil audit etilmedi. Nihayet, kod içün MIT lisenziyası (paketke kirsetilgen luğatlar öz lisenziyasını saqlay) ve vesiqalanğan clean-room cereyanı bulut grammatika hızmetlerine izin berilmegen satın alma tekşerüvleri kibi devlet sektorı sazlavlarında qaytadan qullanuvnı kolaylaştıra.

## 7. Qapatılması kerek olğan boşluqlar, ögünlik sırasınen (eñ çoq 15)

Çaba şkalası: S — künler, M — afta, L — aylar. Tertip mahsulatnıñ ilân etilgen vaadine (mahalliy, çoq tilli, tereñ rumın) ve ışançqa tesirini aks ettire.

1. Baalav korpusı qurıp, er til içün (evel ro, en, fr, es, pt) aniqlıq, tolulıq ve yañlış müsbet ülüşlerini neşir etmek, tek Hunspell bazası ile tutuşturuvnı da qoşıp. Bunsız yuqarıdaki er iddia ölçülmegen. Çaba M.
2. Maqsat tillerde grammatika qaide qapsamını kenişletmek, ro'daki eñ sıq aqiqiy hatalardan başlap, soñra en, fr, es, pt, tek asıl menbalar qullanıp (korpus tedqiqatı, resmiy orfografiya mercelerı, grammatika elkitapları). Çaba L, devamlı.
3. Aqiqiy söz hataları içün istatistik qatlam qoşmaq: qarışıqlıq çiftleri ve er til içün serbest lisenziyalı korpuslardan qurulğan qompakt n-gram ya da söz çoqluğı modeli, ve söz çoqluğını imlâ tekliflerini sıralamaq içün qullanmaq. Çaba L.
4. Macar tili: 0.5.0'da yapıldı (paketke kirsetilgen luğat, tilni añıqlav ve 12 qaide obyektli qaide paketi); qalğanı aqiqiy metinlerde baalav. Çaba S.
5. Alman ve italyan: luğatlar GPL lisenziyalarınen paketke kirsetilgen ve qaide paketleri 0.5.0'da 13 ve 11 qaide obyektine kenişletilgen; qalğanı baalav ve daa qaide. Çaba M.
6. Google Docs desteği, meselâ vesiqa metini eksportı ya da mevcut olsa erişilebilir-DOM rejimi vastasınen, Harper'nıñ onı nasıl işlegenine qarşı tekşerilgen (onıñ mexanizmi bu yerde tekşerilmegen). Çaba L.
7. Mobil: Firefox for Android keñeytme desteğini ve Safari iOS yığıvnı baalamaq; şimdi sınalmağan dep işaretlengen Safari yolunı yürsetip vesiqalamaq. Çaba M'den L'ge.
8. AI talap etmegen üslüp ve açıqlıq tekşerüvleri: edilgen çatı, laflı-aqılsızlıq, nominalizatsiya, til başına cümle uzunlığı variantları, tekrarlanğan cümle başlanğıçları, ihtiyariy paketler olaraq qapsayıcı til listeleri. Çaba M.
9. İhtiyariy mahalliy LLM qayta yazuvını kolaylaştırmaq: yayğın mahalliy işletüv ortamları içün yollamalı sazlav, til başına soratuv şablonları ve localhost serveri mecburiy olmasın dep ihtiyariy brauzer içi model. Çaba M'den L'ge.
10. Mahalliy qalğan mündericeden oquv: qabul etilgen ve etilmegen tekliflerni sayt ve saha başına eslemek, sıq belgisiz sözlerni şahsiy luğatqa qoşmağa teklif etmek, ve domen başına qaide toplamları. Çaba M.
11. Paylaşıla bilgen qaide paketleri ve cemaat sazlavı: özel qaideler ve luğatlar içün imzalı, versiyalı import formatı, Vale üslüplerine ya da CSV import ile üslüp rehberine işlevce yaqın, bundan ğayrı teşkilâtlar içün idare etilgen siyaset yerleştirüvi. Çaba M.
12. Firefox ve, mümkün olsa, Safari içün CI'de brauzerler arası sınav avtomatizatsiyası, ve baalav korpusından regressiya paketi. Çaba S'den M'ge.
13. Musteqil erişilebilirlik tekşerüvi (ekran oquvcınıñ meselelerni añdırması, tek klaviaturanen tüzetüv aqımı, işaretlerniñ kontrastı, yuqarı kontrast rejimi) ve uyğunlıq beyanatı neşri. Çaba S'den M'ge.
14. Mağaza dağıtımı ve ışanç işaretleri: Chrome Web Store, Edge Add-ons ve Firefox Add-ons'ta neşir etmek, tekrarlanabilir yığımlarnen ve deñişmeler jurnalınıñ açıq ritminen. Çaba S.
15. Esas motornı qaytadan qullanğan ihtiyariy til serveri ya da komanda satırı alın tarafı, onıñ redaktorlarğa ve vesiqalama quvurlarına hızmet etmesi içün, bu saada LTeX+ ve Vale yerleşken. Çaba M.

## 8. Tekşerilmegen maddeler

LanguageTool Premium ve Grammarly Pro'nıñ canlı baaları; LanguageTool içün doğru bedava ve Premium simvol çekleri; LanguageTool brauzer keñeytmesiniñ abunesiz daa işlep işlemegeni; Harper'nıñ qaide sanı ve aniq Google Docs desteği; 2026 içün LanguageTool qaide sanları; Vale 3.22.0'nıñ ve soñki Ginger ve Reverso çıqarılışlarınıñ tarihı; raqiplerniñ er qaysı erişilebilirlik beyanatı; Reverso ve Ginger grammatika tilleri ve mahremiyet şartları; LTeX+ macar ve rumın tillerini tekşerip tekşermegeni ve tamamen oflaynda nasıl yürgeni; ve ERATA'nıñ öz teklif saviyesi, yañlış müsbet ülüşi ve müellifniñ öz baalav toplamlarından tış paketke kirsetilgen 27 luğattaki davranışı.
