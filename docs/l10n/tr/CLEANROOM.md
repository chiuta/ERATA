# ERATA — Clean-room yöntemi

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · **Türkçe** · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Sürüm: 0.5.2 · Son güncelleme: 26 Aralık 2026

ERATA sıfırdan yazılmıştır. LanguageTool'un ya da başka herhangi bir yazım denetleyicisinin kodunu, kurallarını (XML/Java), verilerini veya ileti metinlerini **içermez ve bunlardan türetilmemiştir**.

## Yapılanlar
- **Hunspell motoru** (`src/core/hunspell.js`), `.aff`/`.dic` biçiminin kendi uygulamamızdır; biçimin herkese açık tanımından (ön ekler, son ekler, devam bayrakları, birleşik sözcük oluşturma, REP, MAP, KEY, TRY, ICONV ve diğerleri) yola çıkılarak yazılmıştır.
- **Kurallar** (`src/core/rules/*.js`), her dilin dil bilgisi, yazımı ve tipografisine ilişkin genel bilgiden (normatif dil bilgisi kitapları ve yazım kılavuzları) hareketle özgün olarak yazılmıştır; her biri bir JavaScript işlevi ya da kendi hazırladığımız bir tablodur.
- **Dil algılama** (`src/core/langid.js`), yazı sistemi algılamasını ve elle yazılmış işlev sözcükleri ile ayırt edici harf listelerini kullanır.
- **Öneriler** (ağırlıklı Damerau–Levenshtein uzaklığı, diyakritik varyantlar, REP, sözcük bölme) kendi algoritmalarımızdır.
- `test/eval/` altındaki **değerlendirme verileri** (doğru derlemler, etiketlenmiş hata kümeleri, algılama parçaları) projenin kendisi tarafından yazılmıştır.

## Yapılmayanlar
- LanguageTool deposundaki hiçbir dosya açılmamış, kopyalanmamış veya çevrilmemiştir.
- Başka projelerin kural tanımlayıcıları, ileti ifadeleri veya örnek kümeleri yeniden üretilmemiştir.
- LanguageTool'a ya da başka yazım denetleyicilerine ait n-gramlar veya modeller kullanılmamıştır.
- `docs/COMPARISON.md` dosyasındaki karşılaştırma yalnızca herkese açık ürün sayfalarına, belgelere ve mağaza kayıtlarına dayanır.

## Sözlükler üçüncü taraf verileridir
`dict/` içindeki sözlükler clean-room kodunun parçası **değildir** ve ERATA'nın Apache-2.0 lisansı kapsamında **değildir**. Bunlar bağımsız Hunspell projeleridir; kendi lisansları (GPL, LGPL, MPL, BSD, MIT ve diğerleri) altında ayrı veri dosyaları olarak dağıtılır ve ERATA bunları kendi ayrıştırıcısıyla okur. `dict/LICENSES.md`, her dosya için kaynağı, sürümü, yukarı akış (upstream) tarihini ve lisansı listeler.

Üç sözlük hazır Hunspell projesi olarak mevcut değildi ve atıf yapılarak **bu proje tarafından özgür kaynaklardan oluşturuldu**: Kırım Tatarcası (özgür Apertium çözümleyicisiyle üretilen biçimler ve özgür metinler), Rusince ve Romanca (özgür sözlüksel kaynaklardan ve özgür metinlerden alınan sözcük listeleri). Her girdi, belirtilen bir kaynaktan gelir; hiçbir sözcük uydurulmamıştır. Bunlar kısmi kapsama sahip sözcük listeleridir ve derleme betikleri `tools/dict-extra/` içindedir.

## Çeviriler
Arayüz, README, tanıtım sayfası ve bu belgeler 27 dilde mevcuttur. Sekiz temel dil dışında çeviriler, projenin kendi İngilizce metinlerinin özgün makine çevirileridir ve henüz ana dili konuşurları tarafından gözden geçirilmemiştir.

## Katkı kuralları
1. Kuralı, başka bir yazım denetleyicisini izleyerek değil, dile ilişkin kendi bilginizle yazın.
2. Test ekleyin: kuralın işaretlemesi gereken cümleler ve işaretlememesi gereken doğru cümleler, `test/` içinde.
3. Bir dil bilgisi kitabına ya da normatif bir sözlüğe başvurduysanız, bunu commit iletisinde belirtin.
4. Yeni bir sözlük için açık bir özgür lisans ve belgelenmiş bir kaynak gerekir.
