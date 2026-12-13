# ERATA — Clean-room usulı

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · **Qırımtatarca** · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Versiya: 0.5.1 · Soñki yañartuv: 28 noyabr 2026

ERATA sıfırdan yazılğan. O, LanguageTool'nıñ ya da başqa er angi yazı tekşericisiniñ kodunı, qaidelerini (XML/Java), malümatını ya da haber metinlerini **içine almay ve olardan asıl olmağan**.

## Ne yapıldı
- **Hunspell motorı** (`src/core/hunspell.js`) — `.aff`/`.dic` formatınıñ öz realizatsiyamızdır; o, formatnıñ açıq tarifine (prefiksler, suffiksler, devam bayraqları, qoşma sözler yasav, REP, MAP, KEY, TRY, ICONV ve digerleri) esaslanıp yazılğan.
- **Qaideler** (`src/core/rules/*.js`) er tilniñ grammatikası, imlâsı ve tipografiyası aqqında umumiy bilgilerge (normativ grammatikalar ve imlâ qaideleri) esaslanıp original olaraq yazılğan; er biri JavaScript funktsiyası ya da öz cedvelimizdir.
- **Tilni añıqlav** (`src/core/langid.js`) yazı sistemasını añıqlavnı, em de elnen yazılğan yardımcı sözler ve ayırıcı arifler cedvellerini qullana.
- **Teklifler** (ağırlıqlı Damerau–Levenshtein mesafesi, diakritik variantlar, REP, sözlerni bölüv) — öz algoritmlerimizdir.
- `test/eval/` içindeki **bahalav malümatı** (doğru korpuslar, etiketlengen hata toplamları, añıqlav parçaları) proyektniñ özü tarafından yazılğan.

## Ne yapılMAdı
- LanguageTool repozitoriyasından iç bir fayl açılmadı, kopiyalanmadı ve tercime etilmedi.
- Başqa proyektlerniñ qaide identifikatorları, haber ifadeleri ya da misal toplamları tekrarlanmadı.
- LanguageTool'nıñ ya da başqa yazı tekşericileriniñ n-grammaları ya da modelleri qullanılmadı.
- `docs/COMPARISON.md` faylındaki qıyaslav tek açıq mahsul saifelerine, vesiqalarğa ve tükân yazılarına esaslana.

## Luğatlar — üçünci taraf malümatıdır
`dict/` içindeki luğatlar clean-room kodunıñ qısmı **degil** ve ERATA'nıñ Apache-2.0 litsenziyası altında **degil**. Olar mustaqil Hunspell proyektleridir, öz litsenziyaları (GPL, LGPL, MPL, BSD, MIT ve digerleri) altında ayrı malümat faylları olaraq darqatılır, ERATA ise olarnı öz parserinen oquy. `dict/LICENSES.md` er fayl içün menbanı, versiyanı, upstream tarihını ve litsenziyanı köstere.

Üç luğat azır Hunspell proyekti olaraq yoq edi ve olar, menbaları kösterilip, **bu proyekt tarafından serbest menbalardan tizildi**: qırımtatar tili (serbest Apertium analizatorınen yasalğan şekiller ve serbest metinler), rusin ve roman tilleri (serbest leksik menbalardan ve serbest metinlerden alınğan söz cedvelleri). Er bir yazı kösterilgen menbadan kele; iç bir söz uydurılmadı. Bular — qısmen qaplağan söz cedvelleridir, tizüv skriptleri ise `tools/dict-extra/` içinde buluna.

## Tercimeler
İnterfeys, README, taqdim saifesi ve bu vesiqalar 27 tilde bar. Sekiz esas tilden ğayrı, tercimeler proyektniñ öz inglizce metinleriniñ original maşina tercimeleridir ve şimdilik ana tili taşıyıcıları tarafından közden keçirilmedi.

## İsse qoşuv qaideleri
1. Qaideni başqa bir yazı tekşericisine baqıp degil, til aqqında öz bilgiñizge esaslanıp yazıñız.
2. Testler qoşuñız: qaide işaretlemek kerek olğan cümleler ve işaretlememek kerek olğan doğru cümleler, `test/` içinde.
3. Grammatika kitabına ya da normativ luğatqa baqqan olsañız, onı commit haberinde kösteriñiz.
4. Yañı luğat içün açıq-aydın serbest litsenziya ve vesiqalanğan menba kerek.
