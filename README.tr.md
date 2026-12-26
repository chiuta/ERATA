# ERATA — tarayıcı için çevrimdışı yazım ve dil denetimi

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Sürüm: 0.5.2 · Son güncelleme: 26 Aralık 2026

ERATA, yazımı, dil bilgisini, noktalamayı ve tipografiyi **tamamen cihazınızda** denetleyen bir tarayıcı eklentisidir. Hesap, sunucu ya da telemetri yoktur: metniniz bilgisayarınızdan asla çıkmaz. Sıfırdan, clean-room yöntemiyle yazılmıştır ([CLEANROOM.md](CLEANROOM.md) dosyasına bakın) ve Apache-2.0 lisansıyla yayımlanmıştır.

## Özellikler
- `textarea`, `input` ve `contenteditable` alanlarında, zengin metin düzenleyiciler dahil, çalışır. Altı çizili işaretler ayrı bir katmanda çizilir ve **sayfanın DOM'unu asla değiştirmez**.
- **Paragraf başına dil algılama**; böylece yabancı dildeki bölümler yanlış alarmlara yol açmaz.
- **Derin Rumence desteği:** cedilla yerine virgüllü ș/ț, “să/sa”, “într-un”, “între 5 și 10”, “dar/însă” öncesinde virgül, küçük harfle yazılan aylar, pleonazmlar, klitikler ve daha fazlası.
- **Diyakritik işaretlerin geri getirilmesi** (ro, fr, es, pt); yalnızca düzeltmenin belirsiz olmadığı yerlerde uygulanır.
- Erişilebilir işaretler: hata türleri yalnızca renkle değil, çizgi biçimiyle de (dalgalı, düz, kesikli, noktalı) ayırt edilir.
- Kişisel sözlük, düzenli ifadelere (regex) dayalı özel kurallar, site başına açma/kapama anahtarı, ayarları içe ve dışa aktarma, herhangi bir Hunspell sözlüğünü içe aktarma.
- Metin stüdyosu sayfası, “Tümünü düzelt”, okunabilirlik puanı, iki üslup denetimi (çok uzun cümleler, birbirine yakın tekrarlar).
- İsteğe bağlı olarak **yerel** bir model üzerinden yeniden yazma (yalnızca `localhost` üzerindeki OpenAI uyumlu uç nokta); varsayılan olarak kapalıdır.
- 27 dilde arayüz: 8 temel dil (ro, en, fr, it, es, pt, de, hu), Romanya’nın ulusal azınlık dilleri ve 0.5.0 ile gelen Esperanto ve Latince. Arayüz dili, denetlenen dilden bağımsızdır.

Kısayollar: `Alt+Shift+F` etkin alandaki her şeyi düzeltir, `Alt+Shift+E` ERATA'yı geçerli sitede açar veya kapatır. Klavye: Alt+Shift+Boşluk öneriler · Alt+Shift+M menü · Esc kapat.

## Tüm seçenekler ve işlevler
Ayarlayabileceğiniz veya kullanabileceğiniz her şey tek yerde.

- **Denetim kategorileri.** Yazım, dilbilgisi, noktalama, tipografi ve üslup ayrı ayrı açılıp kapatılabilir.
- **Diller.** Paragraf başına otomatik algılama veya bir alan için zorunlu dil (alan menüsü, Metin Stüdyosu); varsayılan dil; İngilizce varyantı: US + GB, yalnızca US veya yalnızca GB.
- **Arayüz.** Denetlenen dilden bağımsız 27 arayüz dili; Yidiş için sağdan sola düzen.
- **Üslup ipuçları.** “Uzun cümle” eşiği (15–120 sözcük, varsayılan 40) ve yakın tekrar uyarıları.
- **Kişisel sözlük ve yok sayma.** Sözcük ekleme, bir uyarıyı yok sayma, bir kuralı kapatma (ayarlardan yeniden açılır), ERATA’yı bir sitede kapatma; genel açma/kapama düğmesi.
- **Özel kurallar.** Desen, değiştirme, ileti ve dil içeren kendi regex kurallarınız; güvenli olmayan veya çok karmaşık desenler reddedilir.
- **Sözlükler.** 27 dilin her birinin sözlük durumu; Hunspell sözlüğü içe aktarma (.aff + .dic ya da ZIP/.oxt/.xpi) ve sonra kaldırma; kısmi sözcük listeleriyle isteğe bağlı yazım denetimi.
- **Hepsini düzelt ve aksanlar.** “Hepsini düzelt”, aksan işaretlerini geri yükleme (ro, fr, es, pt) ve kopyalama düğmeli Metin Stüdyosu sayfası.
- **Yerel yeniden yazım.** Varsayılan olarak kapalı: model adı ve yalnızca localhost üzerindeki bir uç nokta; tarayıcı izin ister.
- **Alanda.** Alandaki rozeti açma veya kapatma; tarayıcının yerleşik yazım denetimini gizleme; `data-erata="off"` işaretli alanlar atlanır.
- **Yedek.** Tüm ayarları JSON dosyası olarak dışa ve içe aktarma.
- **Kısayollar.** Alt+Shift+F hepsini düzelt · Alt+Shift+E bu sitede aç/kapat · Alt+Shift+Space öneriler · Alt+Shift+M menü · Esc kapat.
- **Erişilebilirlik.** İşaretler çizgi biçimiyle ayrışır; arayüz sistemin koyu temasını, yüksek karşıtlığını, zorlanmış renklerini ve azaltılmış hareketini izler; klavyeyle kullanılabilir; düzeltmeler ekran okuyuculara duyurulur.

## Desteklenen diller — gerçekte neler var
0.5.0’dan beri 27 dilin her biri yerleşik bir sözlükle gelir, ancak kalite, yaş ve lisans birbirinden çok farklıdır. Tablo `dict/meta.json` dosyasından üretilir (`dict/LICENSES.md` ile birlikte asıl kaynak); “Kurallar” dile özgü kural nesnelerini sayar.

| Dil | Yazım | Sözlük sürümü | Kaynak tarihi | Kullanılan lisans | Kalite | Kurallar |
|---|---|---|---|---|---|---|
| English (en) | yerleşik | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | tam | 5 |
| Română (ro) | yerleşik | 3.3.10 | 2026-07-27 | MPL-1.1 | tam | 18 |
| Français (fr) | yerleşik | 7.7 | 2026-07-04 | MPL-2.0 | tam | 5 |
| Italiano (it) | yerleşik | 5.1.1 | 2022-11-11 | GPL-3.0 | tam | 11 |
| Español (es) | yerleşik | 2.9 | 2025-02-13 | MPL-1.1 | tam | 3 |
| Português (pt) | yerleşik | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | tam | 2 |
| Deutsch (de) | yerleşik | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | tam | 13 |
| Magyar (hu) | yerleşik | 1.9 | 2025-12-16 | MPL-2.0 | tam | 12 |
| Українська (uk) | yerleşik | 6.7.5 | 2026-02-25 | MPL-1.1 | tam | 15 |
| Türkçe (tr) | yerleşik | 1.1.1 | 2023-12-30 | MPL-2.0 | tam | 13 |
| Qırımtatarca (crh) | yerleşik, varsayılan olarak kapalı | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | sözcük listesi | 6 |
| Русский (ru) | yerleşik | 1.0.9 | 2026-08-19 | MPL-2.0 | tam | 15 |
| Српски (sr) | yerleşik | 2019-04 | 2019-04-20 | MPL-2.0 | tam | 13 |
| Slovenčina (sk) | yerleşik | 2.4.8 | 2024-09-13 | MPL-1.1 | tam | 11 |
| Български (bg) | yerleşik | 4.x | 2018-06-29 | GPL-2.0 | tam | 14 |
| Hrvatski (hr) | yerleşik | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | tam | 12 |
| Ελληνικά (el) | yerleşik | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | tam | 12 |
| ייִדיש (yi) | yerleşik | 9f537e5 | 2017-05-11 | GPL-3.0 | tam | 6 |
| Čeština (cs) | yerleşik | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | tam | 13 |
| Polski (pl) | yerleşik | 20260511 | 2026-06-10 | MPL-1.1 | tam | 11 |
| Հայերեն (hy) | yerleşik | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | tam | 13 |
| Русиньскый (rue) | yerleşik, varsayılan olarak kapalı | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | sözcük listesi | 6 |
| Shqip (sq) | yerleşik | 1.26.11 | 2026-11-06 | GPL-3.0 | tam | 9 |
| Македонски (mk) | yerleşik | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | tam | 10 |
| Romani (rmy) | yerleşik, varsayılan olarak kapalı | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | sözcük listesi | 5 |
| Esperanto (eo) | yerleşik | 2021-04 | 2021-04-11 | GPL-2.0 | tam | 11 |
| Latina (la) | yerleşik | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | tam | 5 |

- **Kalite.** *Tam*, gerçek bir Hunspell sözlüğüdür. *Sözcük listesi* (crh, rmy, rue), bu projenin özgür kaynaklardan derlediği kısmi bir listedir: aynı alandan metinde yaklaşık %92–94, teknik metinde yalnızca %44–67 kapsar. Bu üç dilde yazım denetimi **varsayılan olarak kapalıdır**; seçeneklerden açarsanız yalnızca ölçülü ipuçları gösterir ve daha fazla yanlış alarm verir.
- **Lisanslar.** Sözlükler, kendi lisansları altındaki üçüncü taraf verileridir; Apache-2.0 kapsamında değildir. Birçoğu yalnızca GPL’dir (de, it, cs, bg, mk, eo, la, sq, yi, crh) ve UTF-8’e dönüştürme dışında değiştirilmeden GPL altında dağıtılır; yazarlar birden çok lisans sunuyorsa sütun, ERATA’nın dağıttığı lisansı gösterir. Ayrıntılar: [dict/LICENSES.md](dict/LICENSES.md). hr için kaynak dosya yalnızca “LGPL/SISSL” diyor; yani LGPL sürümü (2.1) orada belirtilmemiş.
- **Kurallar.** Her dil ayrıca 12 ortak kural ve 2 üslup denetimi alır. Sayılar kural nesnelerini sayar (çoğu birkaç deseni bir arada tutar) ve doğruluk hakkında bir şey söylemez; en derin Rumence’dir, en, es, pt, fr, la ve rmy’de yalnızca birkaç kural vardır.
- Başka herhangi bir Hunspell sözlüğü `.aff` + `.dic` çifti olarak ya da tek çift içeren bir ZIP/`.oxt`/`.xpi` paketi olarak içe aktarılabilir; dil algılayıcı yalnızca yukarıdaki 27 dili tanır. Bellekte en çok dört sözlük tutulur (LRU); sıkıştırılmış paket yaklaşık 37 MB’tır.

## Çeviriler
Arayüz, bu README ve tanıtım sayfası 27 dilde vardır. Bunlardan sekizi (ro, en, fr, it, es, pt, de, hu) projenin temel dilleridir; on yedisi 0.4.0’da, ikisi (Esperanto ve Latince) 0.5.0’da eklendi. **Makine çevirisi; henüz anadili konuşan biri tarafından gözden geçirilmedi. Düzeltmeler memnuniyetle karşılanır: https://github.com/chiuta/ERATA/issues** En düşük güven: Rusinçe, Romanice, Kırım Tatarcası, Yidiş ve Latince; orta: Ermenice ve Arnavutça. `docs/l10n/` altındaki belgeler de makine çevirisidir ve İngilizce metin esastır. Arayüzü çevirmek yazım denetimi eklemez: gerçekte nelerin denetlendiği için yukarıdaki tabloya bakın.

## Gizlilik
Tüm denetim eklentinin içinde gerçekleşir. ERATA sunucusu, hesap, telemetri ya da analitik yoktur ve eklenti hiçbir ağ izni istemez. Tek istisna, isteğe bağlı ve varsayılan olarak kapalı olan yerel yeniden yazma özelliğidir; bu özellik, sizin seçtiğiniz bir `localhost`/`127.0.0.1` uç noktasına tek bir cümle gönderebilir. Ayarlar, kişisel sözlük ve içe aktarılan sözlükler cihazınızdaki `storage.local` ve IndexedDB içinde kalır. Parola, e-posta ve kart alanları ile `data-erata="off"` olarak işaretlenmiş alanlar yok sayılır. Ayrıca, açılır penceredeki “Yeni sürümü denetle” düğmesi, yalnızca bastığınızda `api.github.com` adresinden sürüm listesini ister: GitHub o sırada IP adresinizi görür ve hiçbir metniniz gönderilmez. Ayrıntılar: [PRIVACY.md](PRIVACY.md).

## Kurulum
ERATA şimdilik kaynak koddan derlenmektedir.
```bash
npm i && npm run dicts && npm run build
```
- **Gereksinimler:** Chromium tabanlı tarayıcılar (Chrome, Edge, Opera) 120 veya daha yeni sürüm; Firefox 142 veya daha yenisi; Safari 17 veya daha yenisi (test edilmedi).
- **Chrome / Edge / Opera:** `chrome://extensions` adresini açın, Geliştirici modunu etkinleştirin, “Paketlenmemiş öğe yükle”yi seçin ve `dist/chrome` klasörünü gösterin.
- **Firefox:** `about:debugging` adresini açın, “Geçici Eklenti Yükle”yi seçin ve `dist/firefox/manifest.json` dosyasını gösterin.
- **Safari (Xcode ile, yalnızca macOS):** `xcrun safari-web-extension-converter dist/safari`, ardından oluşturulan Xcode projesini derleyip çalıştırın. Safari sürümü yazar tarafından **test edilmemiştir**; bkz. [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA, LanguageTool'un ya da başka herhangi bir denetleyicinin kodundan, kurallarından (XML/Java), verilerinden veya ileti metinlerinden hiçbir şey içermez ve hiçbir şey türetmez. Hunspell ayrıştırıcısı, kurallar, dil algılayıcı ve öneri algoritmaları; kamuya açık biçim tanımlarından ve dil bilgisi ile tipografiye ilişkin genel bilgiden yola çıkılarak sıfırdan yazılmıştır. Yerleşik sözlükler, kendi lisanslarına sahip bağımsız Hunspell projeleridir ([dict/LICENSES.md](dict/LICENSES.md)). Yöntemin tamamı: [CLEANROOM.md](CLEANROOM.md).

## Alternatiflerle karşılaştırma (kısa ve dürüst)
Kaynaklar ve çekincelerle birlikte tam metin: [docs/COMPARISON.md](docs/COMPARISON.md). Rakipler hakkındaki bilgiler 18 Kasım 2026 tarihinde herkese açık sayfalardan derlenmiştir; orada *doğrulanmadı* olarak işaretlenen hiçbir şey kesinleşmiş değildir.

- **LanguageTool, Grammarly, Microsoft Editor:** başlıca dillerde çok daha geniş dil bilgisi kapsamı (LanguageTool; İngilizce, Fransızca, Almanca, İspanyolca ve Portekizce için binlerle ifade edilen kural sayıları yayımlar), ayrıca anlatım netliği ve yeniden yazma özellikleri, Google Docs ve mobil desteği. Varsayılan olarak metni üreticilerinin bulutlarına gönderirler. ERATA göndermez.
- **Harper:** o da tamamen yerel ve çok etkin biçimde geliştiriliyor, ancak yalnızca İngilizce için.
- **Tarayıcının yerleşik yazım denetimi:** temel kipinde yerel; yalnızca yazım denetimi yapar, dil bilgisi denetimi yoktur.
- **Vale ve LTeX+:** düzenleyiciler ve komut satırı için geliştirici araçları; tarayıcı eklentisi değildir.
- **ERATA'nın yararlı olduğu yer:** Rumence, Fransızca, İspanyolca, Portekizce ve İngilizce için yazım denetimini hedefli kurallarla birleştiren yerel bir tarayıcı eklentisi; ayrıca diyakritik işaretleri geri getirme, özel kurallar ve içe aktarılan sözlükler sunar. Rumence için bulunan kaynaklar, mevcut çözümlerin görece zayıf olduğunu düşündürüyor (Microsoft Editor'da yalnızca yazım denetimi; LanguageTool proje sayfası Rumence için yakın zamanda kural değişikliği göstermiyor); bu, bir kıyaslama testine değil, kamuya açık açıklamalara dayanır.
- **Kaybettiği yer:** ERATA’da 27 dile dağılmış yaklaşık 270 dile özgü kural nesnesi, ayrıca 12 ortak kural ve 2 üslup denetimi vardır (kaba, denetlenmemiş bir nesne sayımı); LanguageTool’da büyük diller için binlerce kural bulunur. 0.4.0’dan beri eklenen dillerin çoğunda 5–15 kural vardır ve ağırlıklı olarak sözlük yazımına dayanır. Bağımsız bir derlem üzerinde kesinlik/duyarlık ölçümü yoktur: değerlendirme kümelerini yazar kendisi yazmıştır.

## Bilinen sınırlar
- Köklü denetleyicilere göre çok daha az dil bilgisi kuralı; gerçek sözcük hataları için istatistiksel bir katman yok.
- Bir alanın metninin yalnızca ilk 80.000 karakteri denetlenir; geri kalanı denetlenmez.
- Google Docs yok (canvas tabanlı düzenleyici), mobil yok, masaüstü veya kelime işlemci entegrasyonu yok.
- Otomatik tarayıcı testleri yalnızca Chromium'da çalışır. Firefox `web-ext lint` denetiminden geçer ancak burada bir tarayıcıda çalıştırılmamıştır. Safari test edilmemiştir.
- Kırım Tatarcası, Rusinçe ve Romanice yalnızca kısmi sözcük listelerine sahiptir: yazım denetimi varsayılan olarak kapalıdır ve açıldığında daha fazla yanlış alarm üretir. Diğer sözlükler yaş ve kalite bakımından farklıdır (bazıları 2017–2019 tarihlidir).
- Dahil edilen GPL sözlükleri Apache-2.0 altında değil, kendi lisansları altında dağıtılır. Paket 30 sözlük içerdiği için sıkıştırılmış hâlde yaklaşık 37 MB’tır (açılmış hâlde yaklaşık 150 MB).
- Arayüz ve belge çevirileri gözden geçirilmemiş makine çevirileridir; değerlendirme kümelerini de yazar yazmıştır, dolayısıyla bağımsız bir ölçüt değildir.
- Bağımsız bir erişilebilirlik denetimi yok.
- Proje yeni (ilk sürümler 18 Kasım 2026 tarihli): henüz bir kullanıcı kitlesi ya da geçmiş performansı yok.

## Geliştirme
Node.js >= 24 gerekir.
```bash
npm i            # bağımlılıkları kurar
npm run dicts    # Hunspell sözlüklerini dict/ içine kopyalar
npm test         # birim testleri
npm run build    # dist/chrome, dist/firefox, dist/safari üretir
```
`npm run pack` ayrıca `.zip` arşivleri oluşturur.

## Birlikte gelen sözlükler ve GPL

Sözlükler kendi lisanslarına sahip üçüncü taraf verileridir (Apache-2.0 değil); birkaçı yalnızca GPL'dir. Paketi yeniden dağıtırsanız bu lisanslara uymanız gerekir. Tam ve esas alınan açıklama (İngilizce): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Lisans
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Bkz. [LICENSE](LICENSE). Yerleşik sözlükler kendi lisanslarını korur ([dict/LICENSES.md](dict/LICENSES.md)).

## Destek
ERATA işinize yarıyorsa geliştirilmesine destek olabilirsiniz: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Kalite ve güvenlik

Güvenlik açığı bildirimi: [SECURITY.md](SECURITY.md). Bağımlılık güncellemeleri: Dependabot. Test durumuna ilişkin notlar (İngilizce): [README.md](README.md#quality-and-security).
