# Değişiklik günlüğü

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · **Türkçe** · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Sürüm: 0.5.2 · Son güncelleme: 26 Aralık 2026

## 0.5.2 — 2026-12-26
### Eklendi
- Açılır pencerede, arayüzün 27 dilinin tümünde **“Yeni sürümü denetle”** düğmesi. Yalnızca basıldığında `api.github.com` adresinden sürüm listesini ister ve daha yenisi olup olmadığını söyler; hiçbir şey indirilmez ya da kurulmaz. GitHub o sırada IP adresinizi görür. İçerik güvenliği ilkesi artık `api.github.com` adresine de bağlantıya izin veriyor, başka hiçbir dış adrese değil; yeni izin yok.

## 0.5.1 — 2026-11-28
### Değiştirildi
- **Güvenlik denetimi.** Sayfa betiği ile arka plan betiği arasındaki mesajlaşma kısıtlandı; bir içerik güvenliği ilkesi eklenti sayfalarını kilitler (uzak betik, çerçeve veya veri yok); isteğe bağlı yerel modelle yeniden yazma yalnızca `localhost` / `127.0.0.1` üzerindeki düz http adreslerini, kimlik bilgisi olmadan kabul eder ve yönlendirmeleri reddeder; derleme yeniden üretilebilirdir ve başka herhangi bir ağ çağrısı, eval veya HTML enjeksiyonunda başarısız olur; `LICENSE` ve `NOTICE` pakete dahildir; CI eylemleri commit SHA’larına sabitlenmiştir.
- **Sözlük lisansları.** Her sözlük için lisans bildirimleri sunulur; Bulgarca artık GPL-2.0 altında dağıtılır (sabitlenen kaynak sürümü yalnızca bu metni içerir; üçlü lisans yalnızca npm üst verisiyle doğrulanır) ve “yalnızca GPL” listesine girer; Hırvatça için README, LGPL sürümünün kaynakta belirtilmediğini not eder.

### Düzeltildi
- **Belgeler, çeviriler ve site:** Safari kurulum komutu (`dist/safari`), karşılaştırmalardaki eski veya doğrulanmamış iddialar, boyutlar ve sürümler, bir gereksinim satırı, arayüz ve README’lerde karışık alfabe ve terim düzeltmeleri, gerçek izinlerle uyumlu gizlilik metni, sitenin meta etiketleri, sağdan sola düzen ve küçük ekranlarda taşma.
- Motor ve eklenti denetimlerinden çeşitli düzeltmeler.

## 0.5.0 — 2026-11-28
### Eklendi
- **27 dil**: Esperanto ve Latince, 0.4.0 sürümündeki 25 dile katılıyor (arayüz, README, tanıtım sayfası, kural paketleri, sözlükler). Çevirileri, ana dili konuşanlar tarafından henüz gözden geçirilmemiş makine çevirileridir (en düşük güven: Latince, ayrıca rue, rmy, crh, yi; orta: hy, sq).
- **27 dilin tümü için pakete dahil Hunspell sözlükleri** (30 sözlük dosyası: en-GB, pt-PT ve Latin alfabeli Sırpça varyanttır). Önceden yalnızca ro, en, fr, es ve pt pakete dahildi. Her sözlük kendi lisansını korur; lisans, sürüm, kaynak tarihi ve SHA-256 ile birlikte `dict/LICENSES.md` ve `dict/meta.json` dosyalarında listelenir; birkaçı yalnızca GPL'dir (de, it, cs, bg, mk, eo, la, sq, yi, crh) ve MIT altında değil, GPL altında dağıtılır.
- Kırım Tatarcası, Rusinca ve Romanice için proje tarafından özgür kaynaklardan oluşturulan **kısmi sözcük listeleri** (aynı alandaki metnin yaklaşık %92–94'ü, teknik metnin %44–67'si kapsanır). Bunlarla yazım denetimi **varsayılan olarak kapalıdır**; bir seçenek onu açar ve yalnızca gösterişsiz ipuçları gösterir.
- 27 dilin tümü için kendi kural paketleri (yaklaşık 270 dile özgü kural nesnesi, ayrıca 12 ortak ve 2 üslup denetimi); Almanca ve İtalyanca paketleri bir avuç kuraldan 13 ve 11 kurala çıktı. Kayıt defteri `npm run rules` ile üretilir.
- Dosya çiftine ek olarak, tam olarak bir `.aff` ve bir `.dic` içeren **ZIP'ten sözlük içe aktarma** (`.zip`, `.oxt`, `.xpi`); minimal yerleşik bir ZIP okuyucuyla okunur, diske hiçbir şey yazılmaz.
- Dil algılama 27 dilin tümüne genişletildi, kısa parçalardan oluşan bir değerlendirme kümesiyle.
- Belgeler yenilendi: `dict/meta.json` dosyasından üretilen README tablosu, güncellenmiş `docs/COMPARISON.md`, çevrilmiş her belgede dil çubukları (`node scripts/doc-bars.mjs`).

### Değiştirildi
- Sözlükler tembel yüklenir, bir dil ilk kullanıldığında yüklenir ve bellekte en fazla dördü kalır (LRU, yakın zamanda kullanılanlar için koruma ve katı bir üst sınırla); böylece birden çok dilde yazılmış bir belge, onları her paragrafta yeniden yüklemez. Paket yaklaşık 3 MB'tan zip'lenmiş yaklaşık 37 MB'a çıktı.
- Hunspell motoru: eşsesli girdiler kendi bayraklarını korur, önek artı sonek kombinasyonları, çevreleyen ekler (circumfix), polinom sürede bileşikler, tonossuz Yunanca büyük harfler, Türki dillerdeki kesme işaretli ekler, Latincede isteğe bağlı makronlar, eşdeğer Yidiş yazımları.

### Düzeltildi
- Aynı aralık için bir değiştirme öneren dil kuralı artık genel yazım uyarısına üstün gelir; yalnızca büyük/küçük harf değişikliği artık güvenli düzeltme olarak sunulmaz (büyük harflerin adları ayırt ettiği Almancada asla).
- Yazım denetimi yalnızca paragrafın dilinin alfabesiyle yazılmış sözcükleri denetler; tireli bileşikler yalnızca bilinmeyen parçaları bildirir.
- Kurallar: birkaç ortak kuralda ve Almanca ile İtalyanca kurallarında yanlış pozitifler ve yanlış negatifler düzeltildi.

### Bilinen eksikler
- Arayüzün ve belgelerin tüm çevirileri gözden geçirilmemiş makine çevirileridir; İngilizce metin esastır.
- Değerlendirme kümelerini yazar yazmıştır; bağımsız bir kıyaslama yoktur. Kural paketleri çoğu dilde küçüktür.
- Firefox için lint çalıştırılır, Firefox'ta çalıştırılmaz; Safari test edilmedi. Kısmi sözcük listeleri etkinleştirildiğinde daha fazla yanlış alarm üretir.

## 0.4.1 — 2026-11-28
### Düzeltildi
- Chrome 159'da `<input>` öğelerinde alt çizgiler ve üzerine gelince açılan kart, alanın iç boşluğu kadar kaymıştı; çünkü Chrome girdiler için `clientLeft`/`clientWidth` aracılığıyla (iç boşluklu kutuyu değil) içerik kutusunu bildiriyor. Alan kutusu artık her iki davranışla da çalışan bir yolla türetiliyor. Chromium denetiminin CI'da daha yeni bir tarayıcıda çalıştırılmasıyla bulundu.
- Test takımı: alt piksel (LCD) metin kenar yumuşatma, CI çalıştırıcısında piksel denetimlerinin alt çizgi saydığı kırmızımsı saçaklar bırakıyordu; denetim artık bunu kapatıyor ve CI'da yeniden engelleyici. Başarısızlık ekran görüntüleri ve geometri tanılamaları saklanır.

## 0.4.0 — 2026-11-27
### Eklendi
- Arayüz, README ve tanıtım sayfası **25 dilde**: 8 çekirdek dil ve Romanya'nın ulusal azınlık dilleri (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Yeni 17 dil, ana dili konuşanlar tarafından henüz gözden geçirilmemiş makine çevirileridir (en düşük güven: rue, rmy, crh, yi; orta: hy, sq). Mağaza üst verileri (`_locales`) yalnızca tarayıcı mağazalarının kabul ettiği yereller için. Yidiş sağdan sola dizilir.
- Klavye erişimi: `Alt+Shift+Space` imleçte önerileri açar, `Alt+Shift+M` alan menüsünü açar; odak tuzağı, Esc, odağı geri yükleme, yerelleştirilmiş ARIA etiketleri.
- `npm run eval`: yazarın yazdığı etiketli kümede (bağımsız değil) dil ve kural başına kesinlik/duyarlılık/F1, yazarın yazdığı doğru derlemlerde 1000 sözcük başına yanlış alarm, dil algılama oranı.
- Tanıtım sayfası artık `docs/index.src.html` + `docs/i18n/*.js` dosyalarından derlenir (`npm run site`); arayüz metinleri `extension/i18n/*.js` içindedir.

### Düzeltildi (ikinci düşmanca denetim)
- Motor: 1 MB girdilerde ikinci dereceden süre (cümle bölme, sözcük çevresine bakma, RO_SA): 120 sn'nin üzerinden 4 sn'nin altına; katı zaman bütçesi.
- Hunspell: `REP ^`/`$` durumunda sonsuz döngü, üstel bileşikler, yavaş Fransızca öneriler (~1,2 sn'den ~0,2 sn'ye); hatalı/BOM/CRLF/UTF-16/eski kodlamalı sözlükler istisna fırlatmak yerine uyarıyla yüklenir.
- Kurallar: EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM içinde yanlış pozitifler/negatifler; özel adlar ve yabancı dildeki alıntılar artık yazım alarmı vermez; `fixAll` için üç eşgüçsüz (non-idempotent) durum.
- Kısa parçalarda (3–50 sözcük) dil algılama: yazarın kümesinde %76,9'dan %97,5'e.
- Önbellek: imza çakışmaları, geçersiz kılmadan sonra eski sonuçlar, hatalı bir sözlük tarafından zehirlenme; seçenekler arındırılır; güvensiz (ReDoS) kullanıcı kuralları motorda ve eklentide yerelleştirilmiş bir iletiyle reddedilir.
- Eklenti: kipli `<dialog>`/popover/tam ekran altında görünmez arayüz (artık en üst katmanda); katı CSP altında eksik alt çizgiler; CSS dönüşümleri, yakınlaştırma, dikey metin, RTL ve kırpılmış kaydırma kapsayıcıları altında yanlış geometri; IME kompozisyonu, yerel geri alma ve seçim korunur; uyuyan/yetim service worker ele alınır (yeniden deneme, "bağlantı koptu" rozeti).
- Gizlilik: metne çevrilen ("parolayı göster") bir parola alanı hariç tutulmuş kalır; hassas alan algılama, geniş bir ad düzenli ifadesi yerine `type`/`autocomplete`/`inputmode` kullanır; ağ günlüğü eklentiden 0 dış istek gösterir.
- Erişilebilirlik: AA kontrastlı palet, forced-colors düzeltmeleri, "Denetleniyor…" durumu.

### Bilinen eksikler
- Motor iletileri (kural açıklamaları) yalnızca denetlenen dilde/İngilizcede yerelleştirilmiştir, 25 arayüz dilinde değil.
- Değerlendirme kümelerini yazar yazmıştır; bağımsız bir kıyaslama yoktur. Macarca veya başka azınlık dilleri için yazım denetimi yoktur: arayüzü çevirmek sözlük eklemez.
- Firefox için lint çalıştırılır, Firefox'ta çalıştırılmaz; Safari test edilmedi. Döndürülmüş contenteditable alt çizgi göstermez; küçücük iframe'ler kartı kırpar.

## 0.3.0 — 2026-11-18
- Motorun, kuralların ve eklentinin düşmanca denetimi.
- `docs/COMPARISON.md` eklendi: alternatiflerle kaynaklı, düşmanca bir karşılaştırma (doğrulanmamış olgular işaretlidir).
- Arayüz 8 dilde kullanılabilir: ro, en, fr, it, es, pt, de, hu.
- 8 dilde belgeler (README.md ve README.ro/fr/it/es/pt/de/hu.md); README artık ro, en, fr, es ve pt için özel kural paketleri, de ve it için asgari paketler bulunduğunu doğru biçimde belirtiyor.
- Macarca: yalnızca arayüz, henüz yazım denetimi ve kural yok (belgelerde açıkça belirtilmiştir).
- Bir tanıtım sayfası eklendi.
- Lisans satırı "Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)" olarak güncellendi.

### Düzeltildi
- Motor: uzun dizilerde ikinci dereceden belirteçleyici (4,7 sn -> 47 ms), SENTENCE_CAPITAL ve RO_VIRGULA_DAR içinde felaket düzeyinde geri izleme, O(n^2) çakışma çözümü, paragraf başına eşleşme sınırı, korunan aralıklarda ikili arama.
- Motor: sonuç önbelleği artık kişisel sözlüğün tamamına göre anahtarlanıyor.
- Eklenti: bozuk kayıtlı ayarlar arındırılır; güvensiz/ReDoS kullanıcı regex kuralları reddedilir; sözlük içe aktarma bilinmeyen kodlamaları (cp1250 vb.) tolere eder.
- Arayüz: İtalyanca, Portekizce, Almanca ve Macarca eklendi (8 dil), yerelleştirilmiş eklenti adı/açıklaması (_locales).
- Bilinen eksikler: kart/panelin yalnızca klavyeyle gezinmesi, IME, iç içe kaydırmada yeniden konumlandırma, birkaç aria dizesi henüz yerelleştirilmedi; Macarcada henüz yazım denetimi yok.

## 0.2.0 — 2026-11-18
- ro: 11 yeni kural (klitikler, iar/i-ar, ia/ea, a/ai/am, niciun, "nu X, ci Y", çağrılma durumu, bileşikler).
- pt: kurallar; de ve it: kural paketleri (kullanıcının içe aktardığı sözlük).
- Safari derleme hedefi (test edilmedi) ve macOS iş akışı.

## 0.1.0 — 2026-11-18
- Clean-room motor: kendi Hunspell ayrıştırıcısı, öneriler, paragraf başına dil algılama.
- Diller: ro, en (US/GB), fr, es, pt (yazım); ro, en, fr, es için özel kurallar.
- Aksan işareti geri yükleme (ro/fr/es/pt) ve "Hepsini düzelt".
- MV3 eklentisi: textarea, input, contenteditable; açılır pencere, ayarlar, Metin Stüdyosu.
- Kişisel sözlük, kendi kurallar (regex), Hunspell sözlüklerini içe aktarma, isteğe bağlı yerel yeniden ifade.
