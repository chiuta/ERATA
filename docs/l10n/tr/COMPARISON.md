# ERATA 0.5 ve alternatifleri: düşmanca bir karşılaştırma

[English](../../COMPARISON.md) · [Română](../ro/COMPARISON.md) · [Français](../fr/COMPARISON.md) · [Italiano](../it/COMPARISON.md) · [Español](../es/COMPARISON.md) · [Português](../pt/COMPARISON.md) · [Deutsch](../de/COMPARISON.md) · [Magyar](../hu/COMPARISON.md) · [Українська](../uk/COMPARISON.md) · **Türkçe** · [Qırımtatarca](../crh/COMPARISON.md) · [Русский](../ru/COMPARISON.md) · [Српски](../sr/COMPARISON.md) · [Slovenčina](../sk/COMPARISON.md) · [Български](../bg/COMPARISON.md) · [Hrvatski](../hr/COMPARISON.md) · [Ελληνικά](../el/COMPARISON.md) · [ייִדיש](../yi/COMPARISON.md) · [Čeština](../cs/COMPARISON.md) · [Polski](../pl/COMPARISON.md) · [Հայերեն](../hy/COMPARISON.md) · [Русиньскый](../rue/COMPARISON.md) · [Shqip](../sq/COMPARISON.md) · [Македонски](../mk/COMPARISON.md) · [Romani](../rmy/COMPARISON.md) · [Esperanto](../eo/COMPARISON.md) · [Latina](../la/COMPARISON.md)

Sürüm: 0.5.2 · Son güncelleme: 26 Aralık 2026

ERATA 0.3 için 18 Kasım 2026'da hazırlandı ve ERATA 0.5.0 için 28 Kasım 2026'da yenilendi: yalnızca ERATA ile ilgili ifadeler güncellendi; rakiplere ilişkin olgular 2026-11-18'de toplananlardır ve yeniden doğrulanmamıştır. Tüm web kaynaklarına 2026-11-18'de erişildi ve yalnızca herkese açık ürün sayfaları, belgeler, fiyatlandırma sayfaları, gizlilik politikaları ve uzantı mağazası kayıtları kullanıldı. Hiçbir LanguageTool kaynak koduna veya kural dosyasına bakılmadı (clean-room kısıtı, bkz. CLEANROOM.md). Bir olgu yalnızca üçüncü taraf bir toplayıcıda bulunabildiyse **[üçüncü taraf]** ile, kaynaklar çelişiyorsa veya hiçbir şey bulunamadıysa **[doğrulanmadı]** ile işaretlenmiştir. ERATA ile ilgili rakamlar `chiuta/ERATA` konumundaki deponun sayılmasından gelir ve belirtilen yerlerde yaklaşıktır.

## 1. Yöntem ve çekinceler

ERATA'nın kendi rakamları 28 Kasım 2026'da yerel olarak ölçüldü (sürüm 0.5.0): `src/core/rules/` 27 dilde 269 dile özgü kural nesnesi kaydeder (örneğin ro 18, bg 14, de 13, hu 12, it 11, en 5, fr 5, es 3, pt 2); ayrıca `src/core/style.js` içinde 12 dilden bağımsız kural ve 2 üslup kuralı vardır. Bu nesnelerin çoğu birkaç regex örüntüsünü bir araya getiren "tablo kuralları"dır, dolayısıyla nesne sayısı ne örüntü sayısıdır ne de kalite ölçüsüdür; 0.3'teki yaklaşık yüz denetim tahmininin yerini bu sayı almıştır, ancak bu sayı hâlâ denetlenmemiştir. Pakete dahil Hunspell sözlükleri artık 27 dilin tümü için vardır (`dict/meta.json`; 30 sözlük dosyası), ancak bunlardan üçü (crh, rmy, rue) yazım denetimi varsayılan olarak kapalı kısmi sözcük listeleridir ve çoğu kendi lisansları altındaki üçüncü taraf verileridir, birkaçı yalnızca GPL'dir (`dict/LICENSES.md`). Dil algılayıcı 27 dilin tümünü kapsar.

Rakiplerin kural sayılarını satıcılar neredeyse hiç yayımlamaz. LanguageTool motoru için bulunan tek herkese açık dil başına istatistik, proje belgeleri sayfasından gelir ve LanguageTool 6.6'yı (27 Mart 2025) anlatır; dolayısıyla yaklaşık 20 aylıktır. Aşağıdaki her rakip sayısını bugün var olanın alt sınırı ve bir anlık görüntü olarak değerlendirin, güncel bir sayım olarak değil.

Kanıt kalitesi üzerine bir not: LanguageTool'un ücretsiz katman sınırları ve Premium fiyatları kaynaklar arasında çelişkilidir (bkz. bölüm 3.1). Grammarly, Ginger ve Reverso fiyatları, resmi fiyat sayfaları araştırma araçlarıyla yüklenmediği için çoğunlukla üçüncü taraf toplayıcılardan gelir.

## 2. Özet matris

Gösterge: Y = evet, N = hayır, P = kısmen, ? = doğrulanmadı.

| Yetenek | ERATA 0.5 | LanguageTool Free | LanguageTool Premium | Harper | Grammarly Free | Microsoft Editor | Yerel Chrome/Firefox | Vale | Ginger / Reverso | LTeX+ (ltex-ls-plus) |
|---|---|---|---|---|---|---|---|---|---|---|
| Tamamen yerel çalışır | Y | N varsayılan olarak (web denetimi) | N varsayılan olarak | Y | N | Dilbilgisi için N; yazım yalnızca Edge "Basic" kipinde yerel | Temel yazım için Y; Chrome "Enhanced" için N | Y | N | P (paketli motor mümkün; barındırılan API isteğe bağlı) [ayrıntılar doğrulanmadı] |
| Metin cihazdan çıkar | Hayır (yalnızca isteğe bağlı localhost yeniden ifade) | Evet, satıcı sunucularına | Evet | Hayır | Evet (AWS, ABD) | Evet (Microsoft bulutu) | Hayır (temel); Evet (Chrome enhanced) | Hayır | Evet | Paketliyse hayır; barındırılan API seçilirse evet |
| Hesap gerekli | Hayır | Web sitesi için hayır; uzantı sayfası yalnızca Premium diyor | Evet | Hayır | Evet | Microsoft hesabı | Hayır | Hayır | Çoğu özellik için evet ? | Hayır |
| Tarayıcı uzantısı | Y (Chromium, Firefox; Safari test edilmedi) | Yalnızca site; uzantı bildirildiğine göre yalnızca Premium | Y | Y (Chrome, Firefox, Edge) | Y | Y (Chrome, Edge) | Yerleşik | N | Y | N (düzenleyiciler) |
| Google Docs | N | N | Y (eklenti) | P: sürüm notları Google Docs düzeltmelerinden söz eder [derinlik doğrulanmadı] | Y | N ? | N | N | N ? | N |
| Mobil | N | iOS uygulaması | iOS uygulaması, diğerleri ? | N | Y (klavyeler) | Microsoft uygulamaları üzerinden ? | işletim sistemi yazım denetimi | N | Y (Reverso uygulamaları) | N |
| Masaüstü uygulamaları | N | Windows/macOS uygulamaları | aynı | macOS uygulaması | Windows/macOS | Word | yok | CLI | Y | düzenleyiciler üzerinden |
| Paragraf başına dil algılama | Y | Y ? | Y ? | N (yalnızca İngilizce) | ? | ? | N | N | ? | P (18.7.0'da "auto" kipi) |
| Aksan işareti geri yükleme | Y (ro, fr, es, pt) | N ? | N ? | N | N ? | N ? | N | N | N ? | N |
| Özel regex kuralları | Y | N (Premium'da stil kılavuzu var) | Y (Kişisel Stil Kılavuzu, CSV içe aktarma) | N ? | N | N | N | Y (YAML, regex) | N | LanguageTool yapılandırması üzerinden |
| Hunspell sözlüklerini içe aktarma | Y | N | N | N | N | N | Y (kurulabilir sözlükler) | Y | N | N ? |
| LLM / YZ yeniden yazımı | İsteğe bağlı, yalnızca yerel, varsayılan olarak kapalı | günde 3 ila 5 (kaynaklar farklı) | Sınırsız yeniden ifade | N (açıkça LLM yok) | ayda 100 istem (Free) | İyileştirmeler Microsoft 365 gerektirir | N | N | Y | N |
| Açık kaynak | Y (Apache-2.0) | Motor Y; uzantı N | aynı | Y (Apache-2.0) | N | N | Y (tarayıcılar) | Y (MIT) | N | Y |
| Maliyet | Ücretsiz | Ücretsiz (sınırlı) | Bkz. 3.1 | Ücretsiz | Ücretsiz; Pro için bkz. 3.4 | Temel ücretsiz; iyileştirmeler için M365 | Ücretsiz | Ücretsiz | Bkz. 3.8 | Ücretsiz |

## 3. Ürün bazında bulgular

### 3.1 LanguageTool (ücretsiz ve Premium)

Çalışma modeli: varsayılan olarak bulut. Chrome Web Store kaydı (sürüm 11.5.0, 21 Ekim 2026'da güncellendi, yaklaşık 2.000.000 kullanıcı, puan 3,3), metnin varsayılan olarak şifreli bir bağlantıyla languagetool.org'a gönderildiğini ve geliştiricinin kişisel iletişim, web sitesi içeriği ve kullanıcı etkinliği topladığını beyan ettiğini belirtir. Kaynak: https://chromewebstore.google.com/detail/ai-grammar-checker-paraph/oldceeleldhonbafppcapldpdifcinji (erişim 2026-11-18). Kendi barındırdığınız bir sunucu mümkündür ve uzantı ona yönlendirilebilir, ancak üçüncü taraf bir inceleme kendi barındırılan sunucunun yalnızca temel kuralları içerdiğini söyler **[üçüncü taraf, https://hackceleration.com/labs/switch/languagetool]**.

Hangi veriler çıkıyor: gizlilik politikası (https://languagetool.org/legal/privacy, erişim 2026-11-18), girilen metni ve IP, kullanıcı kimliği ve kaynak URL gibi üst verileri işlediğini, tarayıcı uzantılarının oturum sırasında ziyaret edilen sitelerden içerik ve üst veri toplayabileceğini, saklama süresinin belirli bir süre verilmeden "ticari olarak makul bir süre" olduğunu ve satıcının mülklerinde oturum yeniden oynatma ve analitik araçlarının kullanıldığını söyler. Ayrıca LanguageTool kullanıcı girdilerinin satıcının modellerini eğitmek için kullanılmadığını belirtir. Politika AB veri yerleşiminden söz etmez ve AEA dışı işleme için aktarım güvencelerine atıfta bulunur.

Uzantı erişimi konusunda önemli ve çözülmemiş bir çelişki: resmi bir yardım makalesi, tarayıcı uzantısının artık yalnızca Premium abonelerine sunulduğunu ve ücretsiz kullanıcıların web Dilbilgisi Denetleyicisi ile Yeniden İfade Aracı'nı koruduğunu söyler (https://help.languagetool.org/hc/en-us/articles/39254502438551). Aynı gün alınan Chrome Web Store metni "Bu uzantıyı kullanmak için hesap gerekmez" der. Üçüncü taraf bir inceleme, uzantının 2026'da kesin bir tarih verilmeden yalnızca Premium olduğunu söyler **[üçüncü taraf]**. ERATA'nın yazarı bunu güncel uzantıyı kurarak doğrulamalıdır, çünkü ücretsiz, yerel bir alternatif için en olumlu tek pazar olgusu budur.

Karakter sınırları, hepsi çelişkili **[doğrulanmadı]**: https://languagetool.org/premium adresinden alınan Premium sayfası alan başına 2.000 karakter (ücretsiz) ve 150.000 (Premium) gösterir; resmi bir yardım makalesi 10.000 ve 100.000 gösterir (https://help.languagetool.org/en/articles/307894-what-is-the-difference-between-the-free-version-of-languagetool-and-languagetool-premium); bir yazılım indirme kaydı 10.000 ve 40.000 gösterir (https://www.majorgeeks.com/files/details/languagetool.html); bir toplayıcı 20.000 ve 150.000 gösterir **[üçüncü taraf]**. Olası açıklama, sınırların yüzeye (web sitesi, uzantı, API) göre farklılaşması ve zamanla değişmesidir, ancak bu doğrulanmadı.

Fiyat: resmi fiyat bilgileri yüklenmedi. Toplayıcılar yıllık 69,90 $ ve aylık 24,90 $ verir **[üçüncü taraf]**, bir başkası aylık 4,99 $ verir **[üçüncü taraf]**; bir indirme kaydı yıllık 69,90 $ verir (majorgeeks, yukarıda). Canlı sayfayı denetlemeden fiyat aktarmayın.

Diller ve derinlik: satıcı 30 veya daha fazla dil söyler; gelişmiş Premium denetimleri İngilizce, Almanca, Fransızca, İspanyolca, Felemenkçe, Lehçe ve Portekizceyi kapsar (https://languagetool.org/premium). Dil desteği makalesi (13 Haziran 2025'te yayımlandı, 10 Mart 2026'da gözden geçirildi) İtalyanca ve Romenceyi yalnızca "ayrıca desteklenen" olarak listeler ve yeniden ifadenin onları kapsamadığını söyler (https://languagetool.org/insights/post/product-languages-supported/). Macarca orada anılmaz ve projenin dil tablosunda yoktur. Bu tablo (https://dev.languagetool.org/languages, LanguageTool 6.6, Mart 2025) XML kural sayılarını verir: Romence 457, İtalyanca 141, Almanca 5.224, Fransızca 6.984, İspanyolca 1.644, Portekizce 2.919, İngilizce 6.074 ve Romence ile İtalyanca için son altı ayda kural değişikliği göstermez ("Activity" sütunu; sayfanın kendisinde "inactive" etiketi yoktur). Bunlar satıcı proje istatistikleridir, kalite ölçüsü değildir, ancak ERATA'nın 27 dilin tümü için toplam 269 dile özgü kural nesnesiyle ölçek farkını gösterir. LanguageTool'un durağan olduğu bildirilen Romencede bile 457 kuralı, ERATA'nın 18 kural nesnesinin çok üzerindedir; dolayısıyla ERATA'nın Romencedeki üstünlüğü sayıda değil, hedefli kurallarda ve aksan işaretlerindedir.

Platformlar: Chrome, Edge, Firefox, Opera, Safari için tarayıcı eklentileri; e-posta eklentileri (Gmail, Outlook beta, Apple Mail, Thunderbird); Google Docs, Word, Pages, LibreOffice; Windows, macOS ve iOS uygulamaları (https://languagetool.org/premium).

Proje etkinliği: uzantı kaydı 21 Ekim 2026'da 11.5.0 sürümünü gösterir (mağaza bağlantısı yukarıda). Açık kaynak motoru için geliştirici yol haritası sayfası, listelediği son numaralı sürümün 6.6 (27 Mart 2025) olduğunu ve o zamandan beri projenin yeni numaralı ZIP dosyaları olmadan günlük anlık görüntüler kullandığını söyler (https://dev.languagetool.org/roadmap). Yine de LTeX+ sürüm notları pakete dahil LanguageTool 6.7 (Ekim 2025) ve 6.8'e (Haziran 2026) atıfta bulunur (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html); dolayısıyla motor açıkça hâlâ canlıdır. Sayfalar arasındaki çelişki **[doğrulanmadı]** olarak işaretlenmiştir.

Erişilebilirlik: erişilebilirlik beyanı veya uygunluk iddiası bulunamadı **[doğrulanmadı]**.

### 3.2 Harper

Çalışma modeli: tamamen yerel; site, denetimin cihazda çalıştığını, telemetri ve LLM olmadığını ve verinin cihazdan asla çıkmadığını söyler (https://writewithharper.com/). Chrome mağaza kaydı geliştiricinin veri toplamayacağını veya kullanmayacağını söyler; Firefox'taki izinler sekmeler ve tüm sitelerin verisidir (https://addons.mozilla.org/en-GB/firefox/addon/private-grammar-checker-harper).

Diller: yalnızca İngilizce (ABD, Birleşik Krallık, Kanada, Avustralya, Hindistan); diğer diller gelecekteki bir hedef olarak tanımlanır. Dolayısıyla Harper ro/fr/es/pt/de/it/hu için hiçbir şey sunmaz. Kural sayısı: yayımlanmamış (https://www.everydev.ai/tools/harper böyle diyor) **[doğrulanmadı]**.

Sınırlar: belirtilmiş karakter sınırı yok; satıcı 10 ms altı öneriler iddia eder.

Fiyat: ücretsiz, Apache-2.0.

Platformlar: macOS masaüstü uygulaması, Chrome, Edge ve Firefox uzantıları, VS Code, Obsidian, Neovim, Zed, WordPress, Emacs/Helix/Sublime yapılandırmaları, bir dil sunucusu, bir JavaScript kitaplığı ve bir Rust crate'i (https://writewithharper.com/). v3.1.0 sürüm notları Google Docs işlemesinden ve WordPress Gutenberg iyileştirmelerinden söz eder (https://newreleases.io/project/github/Automattic/harper/release/v3.1.0); dolayısıyla Google Docs büyük olasılıkla uzantı aracılığıyla desteklenir, ancak hiçbir satıcı sayfası bunu doğrulamaz **[doğrulanmadı]**.

Etkinlik: Chrome Web Store ve Firefox kayıtlarında sürüm 3.2.0, 13 Kasım 2026'da güncellendi, yaklaşık 30.000 Chrome kullanıcısı ve 6.242 Firefox kullanıcısı (yukarıdaki bağlantılar ve https://chromewebstore.google.com/detail/private-grammar-checking/lodbfhdipoipcjmlebjbgmmgekckhpfb). Çok etkin.

Erişilebilirlik: hiçbir şey bulunamadı **[doğrulanmadı]**.

### 3.3 Grammarly (ücretsiz)

Çalışma modeli: bulut. Grammarly'nin kendi güvenlik SSS'si verilerin Amerika Birleşik Devletleri'ndeki AWS sunucularında işlendiğini, iletimde ve beklemede şifrelendiğini, kullanıcı içeriğinin anonimleştirilmiş ve toplulaştırılmış örneklerinin kullanıcı vazgeçmedikçe hizmetleri iyileştirmek için kullanılabileceğini ve üretken YZ istemlerinin içerik üzerinde eğitim yapamayan büyük dil modeli sağlayıcılarına gittiğini söyler (https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ).

Diller: şirket 10 Eylül 2025'te İspanyolca, Fransızca, Almanca, Portekizce ve İtalyanca için çok dilli dilbilgisi ve yazım duyurdu (https://www.grammarly.com/blog/product/multilingual-support-launch/) ve 11 Mart 2026'da gerçek zamanlı dilbilgisi ve yazımı, Macarca ve Romence dahil 22 dile, yalnızca düzeltme sunan ve netlik ile tonun sonradan geleceği bir beta olarak genişletti (https://www.grammarly.com/blog/product/multilingual-support-in-additional-languages/). Makale kalitenin hâlâ iyileştirildiğini söyler. Dolayısıyla ro ve hu için derinlik kanıtlanmamıştır ve büyük olasılıkla İngilizceden daha incedir.

Ücretsiz plan sınırları: ayda 100 YZ istemi, temel dilbilgisi ve yazım, ton değiştirmeden ton algılama, tam cümle yeniden yazımı veya intihal denetimi yok **[üçüncü taraf: https://eesel.ai/blog/grammarly-pricing, 9 Haziran 2026 ve https://costbench.com/software/ai-writing-tools/grammarly/free-plan]**. Pro, yıllık faturalamada üye başına aylık 12 $ (peşin 144 $) veya aylık faturalamada aylık 30 $'dır **[üçüncü taraf]**. Karakter sınırları: bulunamadı **[doğrulanmadı]**.

Platformlar: tarayıcı uzantısı, Windows ve Mac masaüstü uygulamaları, iOS ve Android klavyeleri, Google Docs (toplayıcı ve satıcı materyali; klavye iddiası yukarıdaki https://costbench.com adresinden **[üçüncü taraf]**).

Etkinlik: Eylül 2025 ve Mart 2026'da yeni dil çıkışları, dolayısıyla çok etkin. Erişilebilirlik: hiçbir beyan denetlenmedi **[doğrulanmadı]**.

### 3.4 Microsoft Editor

Çalışma modeli: dilbilgisi için bulut. Microsoft'un destek sayfası, Edge'de yazım ve dilbilgisi için yazılan metnin onu saklamayan ve işlemden sonra silen bir Microsoft bulut hizmetine gittiğini, metin tahmininin etkinleştirildiğinde yazılan karakterleri 30 güne kadar önbelleğe aldığını ve Edge "Basic" yazım denetiminin yalnızca cihazda çalıştığını söyler (https://support.microsoft.com/en-au/office/welcome-to-the-microsoft-editor-browser-extension-9a5ee6c4-f6b7-4b26-bbca-cd38a8b44d6a). Uzantı bir Microsoft hesabı gerektirir.

Diller: 20'den fazla. Microsoft'un kullanılabilirlik tablosuna göre, başlangıçta hedeflenen sekiz dil (ro, en, fr, es, pt, de, it, hu) arasında İngilizce, Fransızca, İspanyolca, Portekizce (her iki çeşit), Almanca, İtalyanca ve Macarcada yazım, dilbilgisi ve iyileştirmeler vardır; Romencede yalnızca yazım vardır (https://support.microsoft.com/en-au/word/editor-s-spelling-grammar-and-refinement-availability-by-language). Bu, Microsoft Editor'ı incelenen araçlar arasında Macarca için en güçlü yerleşik araç ve Romence dilbilgisi için ERATA'nın hedefli kurallarından daha zayıf yapar.

Ücretsiz ve ücretli: ücretsiz sürüm temel yazım ve dilbilgisi verir; iyileştirmeler (netlik, kısalık, resmîlik, sözcük dağarcığı) Microsoft 365 gerektirir (https://support.microsoft.com/office/microsoft-editor-checks-grammar-and-more-in-documents-mail-and-the-web-91ecbe1b-d021-4e9e-a82e-abc4cd7163d7). Karakter sınırları: bulunamadı **[doğrulanmadı]**. Platformlar: Edge'de yerleşik, Chrome ve Edge uzantıları, web için Word, Windows için Word, web üzerinde Outlook. Etkinlik ve erişilebilirlik beyanı: doğrulanmadı; Microsoft ürünleri genelde erişilebilirlik uygunluk raporları yayımlar, ancak hiçbiri alınmadı **[doğrulanmadı]**.

### 3.5 Yerel Chrome ve Firefox yazım denetimi (Hunspell)

Chrome'un, tarayıcı veya işletim sistemi tarafından sağlanan ve metni Google'a göndermeyen temel yazım denetimi ile tarayıcıda yazılan metni Google'a gönderen "gelişmiş" yazım denetimi vardır (https://support.google.com/chrome/answer/12027911). Firefox, çok satırlı metin kutularında bilinmeyen sözcükleri kurulu sözlüklerle altı çizili gösterir, kullanıcıların sözlük eklemesine ve birkaçını aynı anda etkinleştirmesine izin verir ve bazı dillerin lisans nedeniyle sözlük içermediğini not eder (https://support.mozilla.org/fi/kb/how-do-i-use-firefox-spell-checker). İkisi de dilbilgisi yapmaz. Diller ve platform kapsamı tarayıcı ve işletim sistemi sözlüklerini izler; Chrome sayfası dilleri listelemez **[doğrulanmadı]**. İkisi de ücretsizdir ve yereldir (temel kip) ve ERATA'nın yazım kalitesinde geçmesi gereken taban çizgisidir. ERATA'nın kendi Hunspell motorunun yerel öneri kalitesine eşit olup olmadığı burada kıyaslanmadı.

### 3.6 Vale

Vale, Windows, macOS ve Linux için MIT lisanslı, düzenli ifadeler kullanabilen YAML stil dosyaları üzerine kurulu bir komut satırı düzyazı lint aracıdır (https://docs.vale.sh). Genel dilbilgisi denetimi yapmaz ve kendi başına tavsiye vermez. İngilizce dışı Hunspell sözlüklerini özel bir `spelling` kuralı aracılığıyla destekler; `MAP`, `KEY` ve `PHONE` yönergelerinin öneriler için okunmadığı belirtilmiş bir sınırlamayla (https://docs.vale.sh/guides/hunspell). 3.22.0 sürümü, bir sürüm izleyicide tarih yalnızca "2 ay önce" olarak listelenir; yani yaklaşık Eylül 2026 **[üçüncü taraf; kesin tarih doğrulanmadı: https://newreleases.io/project/github/vale-cli/vale/release/v3.22.0]**. Yerel, veri makineden çıkmaz. GUI ve tarayıcı entegrasyonu yok. Karakter sınırı bulunamadı. Erişilebilirlik aynı anlamda uygulanamaz; denetlenmedi.

### 3.7 LTeX ve LTeX+ (ltex-ls-plus)

LTeX+, LanguageTool'u LaTeX, Markdown, Typst, AsciiDoc, Org, Quarto, reStructuredText ve diğer işaretleme dillerine uygulayan bir dil sunucusu ve VS Code uzantısıdır; de, fr, es, pt, it ve diğerleri dahil yaklaşık 40 dilde (https://ltex-plus.github.io/ltex-plus/supported-languages.html). Macarca ve Romence sayfanın okunabilen bölümünde adı geçmedi **[doğrulanmadı]**. Son sürüm 18.7.0, 13 Haziran 2026 tarihli, LanguageTool 6.8'i pakete dahil eder ve artımlı paragraf yeniden denetimi vardır; 18.7.1 yaklaşan olarak listelenir (https://ltex-plus.github.io/ltex-plus/ltex-ls-plus/changelog.html). Paketli bir denetleyiciye veya bir LanguageTool sunucusuna karşı çalışabilir ve LanguageTool Premium kimlik bilgilerini alabilir; dolayısıyla verinin makineden çıkıp çıkmadığı yapılandırmaya bağlıdır; resmi sayfalar çevrimdışı davranışı açıkça belirtmedi **[doğrulanmadı]**. Özgün LTeX projesi kendini terk edilmiş bir uzantının halefi olarak tanımlar ve sitesi daha eski sürüm numaraları gösterir; son sürüm tarihi belirlenemedi **[doğrulanmadı]**. Platformlar: VS Code, Emacs, Neovim, Sublime, Helix ve herhangi bir LSP istemcisi (https://ltex-plus.github.io/ltex-plus/installation-usage.html). Bir tarayıcı aracı değildir, dolayısıyla ERATA ile yalnızca çevrimdışı bir motorun ortak kullanımıyla örtüşür.

### 3.8 Ginger ve Reverso

Reverso'nun dilbilgisi denetleyicisinin İngilizce, İspanyolca, Fransızca ve İtalyancayı kapsadığı listelenir (çeviri 28 dil); Mac, Windows, iOS ve Android için ücretsiz uygulamaları ve Chrome, Edge ve Firefox uzantıları vardır; ücretsiz katman, kullanılan sayfada rakam yayımlamadan metin uzunluğunu ve belge hacmini sınırlar; 13 Eylül 2026'da incelendi **[üçüncü taraf: https://tooldirectory.ai/tools/reverso]**. Çıkarılabildiği kadarıyla bulut tabanlıdır; hiçbir gizlilik politikası okunmadı **[doğrulanmadı]**. O kaynakta Reverso'nun dilbilgisi denetleyicisi için ne Romence ne Macarca ne Almanca ne de Portekizce listelenmiştir.

Ginger: bir Chrome kaydı, çevirinin 40 veya daha fazla dili kapsadığını ve Ginger'in "hiçbir kişisel veriyi saklamadığını" söyler (https://chrome.google.com/webstore/detail/ginger-ai-grammar-spell-c/kdfieneakcjfaiglcfcgkidlkmlijjnh/reviews). Bir toplayıcı Premium'u aylık 13,99 $ ve büyüklüğü yayımlanmamış günlük düzeltme sınırlı ücretsiz bir plan olarak verir **[üçüncü taraf: https://toolradar.com/tools/ginger-software/pricing]**. Ginger'in dilbilgisi dilleri belirlenemedi **[doğrulanmadı]**, son sürüm tarihi de.

## 4. Başlangıçta hedeflenen sekiz dil için dil derinliği

| Dil | ERATA 0.5 | LanguageTool | Harper | Grammarly | Microsoft Editor | Yerel tarayıcı | LTeX+ |
|---|---|---|---|---|---|---|---|
| ro | Paketli Hunspell (yaklaşık 181 bin sözlük girdisi), 18 kural nesnesi, aksan işareti geri yükleme | 457 XML kuralı, 6 ayda kural değişikliği yok (6.6 anlık görüntüsü); yeniden ifadede yok | N | Beta, yalnızca düzeltme (Mar 2026) | Yalnızca yazım | Sözlük kuruluysa yazım | LanguageTool üzerinden dahil, derinlik LT gibi |
| en | Paketli US ve GB (US dosyasında yaklaşık 50 bin girdi), 5 kural nesnesi | 6.074 XML kuralı artı 686 karıştırma çifti (LT 6.6) | Evet, derin ve hızlı, sayı yayımlanmamış | Evet, en güçlü | Evet | Yazım | Evet |
| fr | Paketli (yaklaşık 85 bin girdi), 5 kural nesnesi, boşluk kuralları, aksan işaretleri | 6.984 XML kuralı | N | Evet (Eyl 2025'ten beri) | Evet | Yazım | Evet |
| es | Paketli (yaklaşık 58 bin girdi), 3 kural nesnesi, ters işaretler, aksan işaretleri | 1.644 XML kuralı | N | Evet | Evet | Yazım | Evet |
| pt | Paketli (en büyük sözlük, yaklaşık 312 bin girdi; BR ve PT), 2 kural nesnesi | 2.919 XML kuralı, çok etkin | N | Evet | Evet (BR ve PT) | Yazım | Evet |
| de | Paketli (yaklaşık 258 bin girdi, GPL), 13 kural nesnesi | 5.224 XML kuralı | N | Evet | Evet | Yazım | Evet |
| it | Paketli (yaklaşık 95 bin girdi, GPL), 11 kural nesnesi | 141 XML kuralı, 6 ayda kural değişikliği yok (6.6 anlık görüntüsü) | N | Evet | Evet | Yazım | Evet |
| hu | Paketli (yaklaşık 98 bin girdi, MPL-2.0 seçildi), 12 kural nesnesi; dil algılama dahil; gerçek dünya metninde değerlendirilmedi | Dil tablosunda yok | N | Beta, yalnızca düzeltme | Yazım, dilbilgisi, iyileştirmeler | Sözlük kuruluysa yazım | Doğrulanmadı |

ERATA sözlük boyutları `.dic` dosyalarının ham satır sayılarıdır ve doğruluk ölçüsü değildir. Diğer 19 dil (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy, eo, la) burada karşılaştırılmaz: özgün kapsamın dışındaydılar ve onlar için rakip kapsamı araştırılmadı. Rakip sayıları, projenin 2025 anlık görüntüsüne ilişkin kendi istatistiğidir (bölüm 3.1).

## 5. ERATA'nın kaybettiği yerler

ERATA'nın en zayıf noktası ham dilbilgisi kapsamıdır. 27 dile yayılmış yaklaşık 270 elle yazılmış kural nesnesiyle (dil başına 2 ila 18; en, es, fr ve pt'de yalnızca 2 ila 5), büyük dil başına binlerce kural taşıyan motorlarla boy ölçüşemez ve kendi README'si yerleşik denetleyicilerden daha az dilbilgisi kuralı olduğunu kabul eder. Kural kümesinin (beş kural nesnesi) pazara göre en ince olduğu İngilizcede bile, çok etkin geliştirilen ücretsiz yerel bir rakip olan Harper'la ve Grammarly'yle karşı karşıyadır. 0.4.0 ve 0.5.0'da eklenen diller çoğunlukla sözlük yazım denetimi ve birkaç tipografik ve dilbilgisel denetimle kapsanır; bunlardan üçü (Kırım Tatarcası, Rusinca, Romanice) yalnızca yazım denetimi varsayılan olarak kapalı kısmi sözcük listeleriyle kapsanır; Microsoft Editor ve Grammarly betası bu dillerden birkaçını ve Macarcayı çok daha derin kapsar.

YZ ve üslupta ERATA yalnızca iki üslup kuralı, Flesch benzeri bir okunabilirlik puanı ve kullanıcının bir localhost modeline bağlaması gereken isteğe bağlı bir yeniden yazım sunar. Grammarly, LanguageTool Premium ve Microsoft 365 Editor, denetleyicinin içinde kurulum gerektirmeden netlik, ton, kısalık ve tek tıkla yeniden yazım sunar. ERATA'nın yeniden yazım yolu, kullanıcının kendi çıkarım motorunu çalıştırmasını gerektirir; bu, gizlilik öncelikli bir aracı aksi takdirde takdir edecek teknik olmayan kitle için gerçek bir engeldir.

İstatistiksel katman yoktur. Kaynakta n-gram, sıklık veya karıştırma çifti mantığı araması hiçbir şey bulmadı. LanguageTool karıştırma çifti verilerini bildirir (2025 anlık görüntüsünde İngilizce için 686 çift); bunlar Hunspell'in göremediği ve regex kurallarının yalnızca elle seçilmiş öbekler için kapsadığı there/their gibi gerçek sözcük hatalarını yakalar. ERATA'nın ayrıca yazım önerileri için sözcük sıklığı sıralaması yoktur; dolayısıyla öneri sırası yalnızca düzenleme maliyeti sezgisellerine bağlıdır ve ilk sıradaki isabet oranı yerel tarayıcı yazım denetleyicilerine karşı ölçülmemiştir.

Bağlamdan öğrenme yoktur. Grammarly ve diğerleri kullanıcının kabul ettiği ve yok saydığı önerilere, alan sözcük dağarcığına ve ekip stil kılavuzlarına uyum sağlar. ERATA'nın kişisel sözlüğü ve özel regex kuralları vardır; bunlar elle yapılır. Premium LanguageTool, CSV içe aktarmalı kişisel bir stil kılavuzu sunar; ERATA'nın regex kural düzenleyicisi vardır, ancak paylaşılan ekip yapılandırmasına benzer hiçbir şey yoktur.

Yüzey kapsamı dardır. Google Docs desteği yoktur (README'nin kabul ettiği gibi bir canvas düzenleyici), mobil destek yoktur, masaüstü veya sistem genelinde entegrasyon yoktur ve Word, Outlook veya e-posta eklentisi yoktur. Safari test edilmedi ve otomatik testler yalnızca Chromium'da çalışır. Uzantı mağazalarındaki dağıtım durumu depoda belgelenmemiştir; dolayısıyla keşfedilebilirlik, otomatik güncelleme ve mağaza incelemesi açık sorulardır.

Ayrıca bir kanıt boşluğu vardır. Kesinlik, duyarlılık ve yanlış alarm rakamları yalnızca yazarın yazdığı değerlendirme kümeleri için vardır (`npm run eval`), bağımsız bir derlem için yoktur; harici bir erişilebilirlik denetimi bulunamadı ve proje birkaç günlüktür (ilk sürümler 18 Kasım 2026 tarihli); dolayısıyla kullanıcı tabanı, sorun geçmişi ve bakım sicili yoktur; bu, kullanıcıların her gün güvendiği araçlar için önemlidir. Sekiz çekirdek dil dışındaki tüm arayüz ve belge çevirileri gözden geçirilmemiş makine çevirileridir ve paketli 30 sözlük, kendi lisansları altında üçüncü taraf verileridir; birkaçı yalnızca GPL'dir ve yeniden kullananın saygı göstermesi gerekir; uzantı paketi zip'lenmiş yaklaşık 37 MB'tır.

## 6. ERATA'nın kazandığı yerler

ERATA'nın en güçlü argümanı mimari gizliliktir. Sunucusu, hesabı, telemetrisi ve isteğe bağlı, varsayılan olarak kapalı bir localhost yeniden yazım uç noktası dışında ağ izni yoktur (PRIVACY.md). LanguageTool, Grammarly ve Microsoft Editor'ın hepsi metni satıcı bulutlarına gönderir ve LanguageTool politikası uzantı düzeyinde içerik ve üst veri toplamayı, oturum yeniden oynatmayı, analitiği ve belirtilmemiş bir saklama süresini açıklar. Bu özelliği yalnızca Harper ve Vale karşılar; Harper yalnızca İngilizceyi kapsar, Vale ise bir geliştirici aracıdır.

İkinci avantaj, dillerin çevrimdışı çalışmayla birleşimidir. Yerel araçlar arasında Harper yalnızca İngilizceyi kapsar; yerel tarayıcı yazım denetimi birçok dilde dilbilgisiz yazımı kapsar; Vale kurulum gerektirir. ERATA, bir tarayıcı uzantısında Romence, Fransızca, İspanyolca, Portekizce ve İngilizce için yerel yazım artı hedefli kurallar ve toplamda 27 dil için yerel sözlük yazımı sunan, incelenen tek üründür. Özellikle Romence için LanguageTool'un proje sayfası bu dil için yakın zamanda kural değişikliği göstermez ve Microsoft Editor yalnızca yazım sunar; dolayısıyla ERATA'nın özel kuralları (cedilla ile virgül altı karşılaştırması, "să/sa", "într-un", "între 5 și 10", "dar/însă" öncesinde virgüller, pleonazmlar, klitikler, "iar/i-ar") yerleşik oyuncuların zayıf hizmet verdiği bir nişe hitap eder. ro, fr, es ve pt için aksan işareti geri yükleme, bu çalışmada belgelenen diğer ürünlerin hiçbirinin duyurmadığı bir özelliktir; ancak yokluğu her rakip için ayrıntılı biçimde doğrulanmamıştır.

Üçüncüsü, ERATA, LanguageTool çevresindeki fiyat ve sınır çalkantısından uzaktır; LanguageTool'un kendi sayfaları ücretsiz sınırlar konusunda 2.000 ile 20.000 karakter arasında çelişir ve uzantısı artık abonelik gerektirebilir. ERATA'nın kullanıcıya dönük tasarımında bir üst sınır yoktur, ancak arka plan betiği denetlediği metni 80.000 karakterde keser (extension/background.js); bu, LanguageTool ücretsiz sınırlarının hâlâ çok üzerindedir ve LanguageTool Premium ile karşılaştırılabilirdir; büyük metin performansı test edilmedi. Dördüncüsü, genişletilebilirlik alışılmadıktır: kullanıcılar herhangi bir Hunspell sözlüğünü içe aktarabilir, regex kuralları yazabilir, site başına anahtarlar ayarlayabilir ve ayarları içe veya dışa aktarabilir; bu birleşim başka yerde yalnızca tarayıcı arayüzü olmayan Vale'de bulunur. Beşincisi, erişilebilir işaretler (dalgalı, düz, kesik çizgili, noktalı alt çizgiler) ve sayfa DOM'unu değiştirmeyen müdahaleci olmayan bir kaplama açık tasarım hedefleridir; hiçbir rakip erişilebilirlik iddiası bulunamadı, ancak ERATA'nın kendi erişilebilirliği bağımsız olarak denetlenmedi. Son olarak, kod için MIT lisansı (paketli sözlükler kendi lisanslarını korur) ve belgelenmiş clean-room süreci, bulut dilbilgisi hizmetlerine izin verilmeyen kamu sektörü ortamlarında, örneğin satın alma denetimlerinde yeniden kullanımı kolaylaştırır.

## 7. Kapatılacak öncelikli boşluklar (en fazla 15)

Çaba ölçeği: S günler, M haftalar, L aylardır. Sıra, ürünün ilan edilen vaadi (yerel, çok dilli, derin Romence) ve güvenilirlik üzerindeki etkiyi yansıtır.

1. Bir değerlendirme derlemi oluşturup dil başına kesinlik, duyarlılık ve yanlış pozitif oranlarını (önce ro, en, fr, es, pt) yalnızca Hunspell taban çizgisiyle bir karşılaştırma dahil yayımlamak. Bu olmadan yukarıdaki her iddia ölçülmemiştir. Çaba M.
2. Hedef dillerde dilbilgisi kuralı kapsamını genişletmek; önce ro'daki en sık gerçek hatalardan başlayarak, sonra en, fr, es, pt, yalnızca özgün kaynaklarla (derlem araştırması, resmî yazım kaynakları, dilbilgisi el kitapları). Çaba L, sürekli.
3. Gerçek sözcük hataları için istatistiksel bir katman eklemek: serbest lisanslı derlemlerden oluşturulmuş karıştırma çiftleri ve dil başına kompakt bir n-gram veya sözcük sıklığı modeli; ve yazım önerilerini sıralamak için sözcük sıklığını kullanmak. Çaba L.
4. Macarca: 0.5.0'da tamamlandı (paketli sözlük, dil algılama ve 12 kural nesneli bir kural paketi); geriye gerçek dünya metninde değerlendirme kalır. Çaba S.
5. Almanca ve İtalyanca: sözlükler GPL lisansları altında pakete eklendi ve kural paketleri 0.5.0'da 13 ve 11 kural nesnesine genişletildi; geriye değerlendirme ve daha fazla kural kalır. Çaba M.
6. Google Docs desteği; örneğin belge metni dışa aktarımı veya varsa erişilebilir DOM kipi aracılığıyla, Harper'ın bunu nasıl ele aldığına karşı denetlenerek (mekanizması burada doğrulanmadı). Çaba L.
7. Mobil: Android için Firefox uzantı desteğini ve bir Safari iOS derlemesini değerlendirmek; şu anda test edilmedi olarak etiketlenen Safari yolunu çalıştırıp belgelemek. Çaba M ila L.
8. YZ gerektirmeyen üslup ve netlik denetimleri: edilgen çatı, sözcük bolluğu, adlaştırma, dile göre cümle uzunluğu varyantları, tekrarlanan cümle başlangıçları, isteğe bağlı paketler olarak kapsayıcı dil listeleri. Çaba M.
9. İsteğe bağlı yerel LLM yeniden yazımını kolaylaştırmak: yaygın yerel çalışma zamanları için yönlendirmeli kurulum, dil başına istem şablonları ve bir localhost sunucusunun zorunlu olmaması için isteğe bağlı tarayıcı içi model. Çaba M ila L.
10. Yerel kalan bağlam öğrenimi: kabul edilen ve yok sayılan önerileri site ve alan başına hatırlamak, sık görülen bilinmeyen sözcüklerin kişisel sözlüğe eklenmesini önermek ve alan adı başına kural kümeleri. Çaba M.
11. Paylaşılabilir kural paketleri ve ekip yapılandırması: özel kurallar ve sözlükler için imzalı, sürümlü bir içe aktarma biçimi; işlevce Vale stilleriyle veya CSV içe aktarmalı bir stil kılavuzuyla karşılaştırılabilir; ayrıca kuruluşlar için yönetilen ilke dağıtımı. Çaba M.
12. Firefox ve mümkünse Safari için CI'da tarayıcılar arası test otomasyonu ve değerlendirme derleminden bir gerileme paketi. Çaba S ila M.
13. Bağımsız erişilebilirlik incelemesi (sorunların ekran okuyucu duyuruları, yalnızca klavyeyle düzeltme akışı, işaretlerin kontrastı, yüksek kontrast kipi) ve bir uygunluk beyanının yayımlanması. Çaba S ila M.
14. Mağaza dağıtımı ve güven sinyalleri: Chrome Web Store, Edge Add-ons ve Firefox Add-ons'ta yayımlamak; yeniden üretilebilir derlemeler ve herkese açık bir değişiklik günlüğü ritmiyle. Çaba S.
15. Çekirdek motoru yeniden kullanan, isteğe bağlı bir dil sunucusu veya komut satırı ön yüzü; böylece LTeX+ ve Vale'in yerleşik olduğu bir alan olan düzenleyicilere ve belgeleme boru hatlarına hizmet edebilir. Çaba M.

## 8. Doğrulanamayan öğeler

LanguageTool Premium ve Grammarly Pro'nun canlı fiyatları; LanguageTool için doğru ücretsiz ve Premium karakter sınırları; LanguageTool tarayıcı uzantısının abonelik olmadan hâlâ çalışıp çalışmadığı; Harper'ın kural sayısı ve kesin Google Docs desteği; LanguageTool'un 2026 kural sayıları; Vale 3.22.0'ın ve Ginger ile Reverso'nun son sürümlerinin tarihi; rakiplere ilişkin herhangi bir erişilebilirlik beyanı; Reverso ve Ginger dilbilgisi dilleri ve gizlilik koşulları; LTeX+'nın Macarca ve Romenceyi denetleyip denetlemediği ve tamamen çevrimdışı nasıl davrandığı; ve ERATA'nın kendi öneri kalitesi, yanlış pozitif oranı ve yazarın kendi değerlendirme kümelerinin ötesinde 27 paketli sözlükteki davranışı.
