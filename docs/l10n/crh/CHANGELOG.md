# Deñişmeler jurnalı

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · **Qırımtatarca** · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Versiya: 0.5.2 · Soñki yañartuv: 26 dekabr 2026

## 0.5.2 — 2026-12-26
### İlâve etilgen
- Popup’ta, arayüzniñ 27 tiliniñ episinde **“Yañı versiyanı tekşer”** dögmesi. Yalıñız basılğanda `api.github.com` adresinden versiyalar cedvelini soray ve daa yañısı olıp-olmağanını ayta; iç bir şey endirilmez ve qurulmaz. GitHub o vaqıt IP adresiñizni körer. Mündericeniñ emniyet siyaseti endi `api.github.com` adresine de bağlanmağa izin bere, başqa iç bir tış adreske degil; yañı izin yoq.

## 0.5.1 — 2026-11-28
### Deñiştirilgen
- **Emniyet teşkerüvi.** Saife betti ve arqa plan betti arasındaki mesajlaşuv sıñırlandı; bir mündericeniñ emniyet siyaseti eklenti saifelerini qulfalay (uzaq bet, çerçeve yaki malümat yoq); ihtiyariy yerli model ile qayta yazuv tek `localhost` / `127.0.0.1` üzerindeki oñay http adreslerini, kimlik malümatısız, qabul eter ve yöneltüvlerni ret eter; yığma tekrarlanır ve başqa er bir ağ çağırışında, eval yaki HTML kirsetüvinde muvafaqiyetsiz olur; `LICENSE` ve `NOTICE` pakette bar; CI areketleri commit SHA’larğa bağlandı.
- **Lugat ruhsatları.** Er lugat içün ruhsat bildirimleri berilir; bulğarca endi GPL-2.0 altında taraltıla (bekitilgen menba versiyası tek şu metinni ihtiva eter; üç ruhsat tek npm meta malümatınen tasdiqlana) ve “tek GPL” cedveline kire; hırvatça içün README LGPL versiyasınıñ menbada köstermegenini qayd eter.

### Tüzetilgen
- **Vesiqalar, tercümeler ve sayt:** Safari qurmaq komandası (`dist/safari`), qarşılaştırmalardaki eskirgen yaki tekşerilmegen iddialar, ölçüler ve versiyalar, telepler satırı, arayüz ve README’lerde qarışıq elifbe ve terminologiya tüzetmeleri, aqiqiy izinlerge uyğun mahremiyet metni, saytnıñ meta etiketleri, sağdan sola yerleştirüv ve kiçik ekranlarda taşuv.
- Motor ve eklenti teşkerüvlerinden türlü tüzetmeler.

## 0.5.0 — 2026-11-28
### İlâve etilgen
- **27 til**: Esperanto ve Latin tili 0.4.0'nıñ 25 tiline qoşula (interfeys, README, taqdimat saifesi, qaide paketleri, luğatlar). Olarnıñ tercümeleri maşina tercümesidir ve ana tilinde laf yürsetkenler tarafından daa tekşerilmegen (eñ aşağı ışanç: Latin tili, bundan ğayrı rue, rmy, crh, yi; orta: hy, sq).
- **27 tilniñ episi içün paketke kirsetilgen Hunspell luğatları** (30 luğat fayli: en-GB, pt-PT ve sırp tilinde Latin yazısı variantlardır). Evelce tek ro, en, fr, es ve pt paketke kirsetilgen edi. Er luğat öz lisenziyasını saqlay; olar versiya, yuqarı aqım tarihı ve SHA-256 ile birlikte `dict/LICENSES.md` ve `dict/meta.json` faylında kösterilgen; bazıları tek GPL'dir (de, it, cs, bg, mk, eo, la, sq, yi, crh) ve MIT'ke degil, GPL'ge köre ayrıla.
- Qırımtatar, rusin ve romani tilleri içün proyekt tarafından serbest menbalardan tizilgen **qısmiy söz listeleri** (aynı saha metniniñ taxminen 92–94%, texnik metniñ 44–67% qaplanması). Olarnen imlâ tekşerüvi **ögden belgilengen alda söndürilgen**; bir parametr onı yaqa ve tek ketmeyce ipuçlarnı köstere.
- 27 tilniñ episi içün öz qaide paketleri (taxminen 270 tilge has qaide obyekti, bundan ğayrı 12 umumiy ve 2 üslüp tekşerüvi); alman ve italyan paketleri birkaç qaideden 13 ve 11 qaidege qadar büyüdi. Reyestr `npm run rules` ile yaratıla.
- **ZIP'ten luğat import etüv** (`.zip`, `.oxt`, `.xpi`), fayl çiftinden ğayrı, tam bir `.aff` ve bir `.dic` ihtiva etken; eñ kiçik ögden kirsetilgen ZIP oquvcı ile oqula, diskke iç bir şey yazılmay.
- Tilni añıqlav 27 tilniñ episine kenişletilgen, qısqa parçalar içün baalav toplamı ile.
- Vesiqalar yañartılğan: README cedveli `dict/meta.json`'dan yaratıla, `docs/COMPARISON.md` aqiqiy alğa keltirilgen, er tercüme etilgen vesiqada til çubuqları (`node scripts/doc-bars.mjs`).

### Deñiştirilgen
- Luğatlar tembel yüklene, tilniñ birinci qullanuvında, ve hafızada eñ çoq dörtü qala (LRU, yaqında qullanılğanlarnı qorçalav ve qatı çek ile), şuña köre bir qaç tilli vesiqa er abzas içün luğatlarnı yañıdan yüklemey. Paket taxminen 3 MB'den ziplengen taxminen 37 MB'ge büydi.
- Hunspell motoru: omonim yazılar öz bayraqlarını saqlay, ögüne-soñuna ek birleşmeleri, çevre eklerı, çoqterimli vaqıtta quramalar, tonossız yunan büyük arifleri, türkiy apostrofnı ekler, Latin tilinde ihtiyariy makronlar, yidişniñ muadil imlâları.

### Tüzetilgen
- Aynı aralıq içün almaştırma teklif etken til qaidesi endi umumiy imlâ alarmını yeñe; tek büyük-kiçik arif deñişmesi endi emin tüzetüv olaraq teklif etilmey (alman tilinde asla, anda büyük arifler isimlerni ayırt ete).
- İmlâ tekşerüvi tek abzasnıñ tili yazısınen yazılğan sözlerni tekşere; tire ile quramalar tek belgisiz qısımlar aqqında haber bere.
- Qaideler: bir qaç umumiy, ayrıca alman ve italyan qaidelerinde yañlış müsbet ve yañlış menfiy neticeler tüzetilgen.

### Belli boşluqlar
- İnterfeys ve vesiqalarnıñ bütün tercümeleri maşina tercümesidir, tekşerilmegen; ingiliz metni üstün tutula.
- Baalav toplamlarını müellif yazğan; musteqil benchmark yoq. Qaide paketleri tillerniñ çoqusında kiçik.
- Firefox tek linterden keçirilgen, işletilmegen; Safari sınalmağan. Qısmiy söz listeleri yaqılğanda daa çoq yañlış alarm bere.

## 0.4.1 — 2026-11-28
### Tüzetilgen
- Chrome 159'da `<input>` elementlerinde altı çizgiler ve üstünde çıqqan kartoçka saha ariçlemesi qadar kaydırılğan edi, çünki o `clientLeft`/`clientWidth` vastasınen input'ler içün ariçleme qutusını degil, mündericeniñ qutusını haber bere. Şimdi saha qutusı eki alda da işley bolğan usulnen çıqarıla. CI'de Chromium auditini daa yañı brauzerde işletüvde tapılğan.
- Sına paketi: subpiksel (LCD) metin yumuşatuvı CI işletkicide qırmızımtıl kenarlar qaldırdı, olarnı piksel tekşerüvleri altı çizgiler olaraq saydı; audit şimdi onı söndüre ve CI'de yañıdan bloklay. Hata ekran körüntüleri ve geometriya diagnozları saqlana.

## 0.4.0 — 2026-11-27
### İlâve etilgen
- İnterfeys, README ve taqdimat saifesi **25 tilde**: 8 asıl til ve Romaniyanıñ milliy azlıq tilleri (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). 17 yañı til maşina tercümesidir ve ana tilinde laf yürsetkenler tarafından daa tekşerilmegen (eñ aşağı ışanç: rue, rmy, crh, yi; orta: hy, sq). Mağaza meta malümatı (`_locales`) tek brauzer mağazalarınıñ qabul etken lokalleri içün. Yidiş sağdan sola yerleştirilgen.
- Klaviatura ile erişim: `Alt+Shift+Space` imlecniñ yanında tekliflerni aça, `Alt+Shift+M` saha menyusını aça; fokus tuzağı, Esc, fokusnı qaytarıv, lokallengen ARIA etiketleri.
- `npm run eval`: müellif yazğan işaretlengen toplamda (musteqil degil) er til ve er qaide içün aniqlıq/tolulıq/F1, müellif yazğan doğru korpuslarda 1000 söz başına yañlış alarmlar, tilni añıqlav ülüşi.
- Taqdimat saifesi şimdi `docs/index.src.html` + `docs/i18n/*.js`'den toplana (`npm run site`); UI satırları `extension/i18n/*.js` içinde yaşay.

### Tüzetilgen (ekinci raqip audit)
- Motor: 1 MB kirişlerinde kvadrat vaqıt (cümle bölüv, söz etrafına baqış, RO_SA): >120 san'den <4 san'ge; qatı vaqıt bütçesi.
- Hunspell: `REP ^`/`$` ile sonsuz dögme, eksponensial quramalar, yavaş fransuz teklifleri (~1,2 san'den ~0,2 san'ge); bozuq/BOM/CRLF/UTF-16/eski kodlamalı luğatlar istisna atmay, tenbihnen yüklene.
- Qaideler: EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM içinde yañlış müsbet/menfiy neticeler; has isimler ve ecnebiy sitatalar endi imlâ alarmı çıqarmay; üç idempotent olmağan `fixAll` hali.
- Qısqa parçalarda (3–50 söz) tilni añıqlav: müellifniñ toplamında 76,9%'den 97,5%'ge.
- Keş: imza çarpışmaları, ğayrı-yaraqlı eylemeden soñ eskirgen neticeler, kütüp çıqqan luğat ile zeerlenüv; parametrler temizlene; qorqunçlı (ReDoS) qullanıcı qaideleri motorda ve keñeytmede lokallengen haber ile ret etile.
- Keñeytme: modal `<dialog>`/popover/tam ekranda UI körünmey edi (şimdi üst qatlamda); qatı CSP altında altı çizgiler yoq edi; CSS transformları, zoom, dikey metin, RTL ve kesilgen aydav konteynerlerinde yañlış geometriya; IME kompozitsiyası, tuvğan undo ve saylav qorçalanğan; uyuğan/yetim service worker işlene (tekrar, «bağlantı yoğaldı» nişanı).
- Mahremiyet: metinge deñiştirilgen («parolni köster») parol sahası kenarda qala; hassas sahalarnı añıqlav keniş ad regex'i yerine `type`/`autocomplete`/`inputmode` qullana; ağ jurnalı keñeytmeden 0 tış soratuv köstere.
- Erişilebilirlik: AA kontrast paletası, forced-colors tüzetüvleri, «Tekşerile…» alı.

### Belli boşluqlar
- Motor haberleri (qaide añlatmaları) tek tekşerilgen tilde/ingilizde lokallengen, 25 UI tilinde degil.
- Baalav toplamlarını müellif yazğan; musteqil benchmark yoq. Macar tilinde ya da diger azlıq tillerinde imlâ tekşerüvi yoq: interfeysni tercüme etüv luğat qoşmay.
- Firefox tek linterden keçirilgen, işletilmegen; Safari sınalmağan. Aylandırılğan contenteditable'da altı çizgiler yoq; kiçik iframe'ler kartoçkanı kese.

## 0.3.0 — 2026-11-18
- Motornıñ, qaidelerniñ ve keñeytmeniñ raqip audit'i.
- `docs/COMPARISON.md` ilâve etilgen: alternativlernen raqip, menbalı tutuşturuv (tekşerilmegen faktlar işaretlengen).
- İnterfeys 8 tilde mevcut: ro, en, fr, it, es, pt, de, hu.
- Vesiqalar 8 tilde (README.md ve README.ro/fr/it/es/pt/de/hu.md); README şimdi ro, en, fr, es ve pt içün ayrı qaide paketleri bar, de ve it içün eñ kiçigi bar dep doğru ayta.
- Macar tili: tek interfeys, imlâ tekşerüvi ve qaideler daa yoq (vesiqalarda açıq aytılğan).
- Taqdimat saifesi ilâve etilgen.
- Lisenziya satırı «Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)» olaraq yañartılğan.

### Tüzetilgen
- Motor: uzun sıralarda kvadrat tokenizer (4,7 san -> 47 ms), SENTENCE_CAPITAL ve RO_VIRGULA_DAR içinde feleketli backtracking, O(n^2) üst-üste tüşüvni çözüv, abzas başına eşleşme çegi, qorçalanğan aralıqlarda ikili qıdıruv.
- Motor: netice keşi şimdi bütün şahsiy luğatnıñ açqıçı ile.
- Keñeytme: bozulğan saqlanğan ayarlar temizlene; qorqunçlı/ReDoS qullanıcı regex qaideleri ret etile; luğat importı belgisiz kodlamalarnı (cp1250 ve ilh.) qabul ete.
- UI: italyan, portugal, alman ve macar tilleri ilâve etilgen (8 til), keñeytmeniñ lokallengen adı/tasviri (_locales).
- Belli boşluqlar: kartoçka/panel klaviaturanen nevigatsiyası, IME, içki aydavnıñ yerini yañıdan tayinlev, bir qaç aria satırı daa lokallenmegen; macar tilinde imlâ tekşerüvi daa yoq.

## 0.2.0 — 2026-11-18
- ro: 11 yañı qaide (klitikler, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y”, vokativ, quramalar).
- pt: qaideler; de ve it: qaide paketleri (qullanıcı import etken luğat).
- Safari yığıv maqsadı (sınalmağan) ve macOS workflow.

## 0.1.0 — 2026-11-18
- Clean-room motor: öz Hunspell parseri, teklifler, abzas başına tilni añıqlav.
- Tiller: ro, en (US/GB), fr, es, pt (imlâ); ro, en, fr, es içün ayrı qaideler.
- Diakritikalarnı qaytarıv (ro/fr/es/pt) ve «Episini tüzet».
- MV3 keñeytme: textarea, input, contenteditable; popup, ayarlar, Metin Studiyası.
- Şahsiy luğat, öz qaideler (regex), Hunspell luğatları import etüvi, ihtiyariy mahalliy qayta ifade.
