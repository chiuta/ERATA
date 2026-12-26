# ERATA — brauzer içün oflayn yazı tekşericisi

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versiya: 0.5.2 · Soñki yañartuv: 26 dekabr 2026

ERATA — imlâni, grammatikanı, punktuatsiyanı ve tipografiyanı **tamamen cihazıñızda** tekşergen brauzer keñeytmesidir. Hesap, server ve telemetriya yoq: metniñiz kompyuteriñizden asla çıqmaz. ERATA sıfırdan, clean-room usulında yazılğandır ([CLEANROOM.md](CLEANROOM.md) faylına baqıñız) ve Apache-2.0 litsenziyasınen neşir etilgen.

## İmkânlar
- `textarea`, `input` ve `contenteditable` sahalarında, zengin redaktorlarda da, işler. Astı çizgiler ayrı bir qatlamda çizilir ve **saifeniñ DOM'unı asla deñiştirmez**.
- **Er abzats içün tilni añıqlav**; şuña körä başqa tildeki parçalar yañlış alarmlarğa sebep olmaz.
- **Rumın tili içün çuqur destek:** cedilla yerine astında virgüllü ș/ț, «să/sa», «într-un», «între 5 și 10», «dar/însă» aldında virgül, kiçik ariflernen yazılğan ay adları, pleonazmlar, klitikler ve digerleri.
- **Diakritik işaretlerniñ restavratsiyası** (ro, fr, es, pt), yalıñız tüzetüv bir manalı olğan yerlerde qullanılır.
- Erişilebilir işaretler: hata türleri yalıñız renknen degil, sızıq şeklinen de (dalğalı, tutaş, kesik, noqtalı) farq etilir.
- Şahsiy luğat, kendi regex qaideleriñiz, er sayt içün ayrı açmaq/qapatmaq imkânı, ayarlarnı import ve eksport etmek, istegen Hunspell luğatını import etmek.
- Metin studiyası saifesi, «Hepsini tüzet», oqulışlılıq balı, eki üslüp tekşerüvi (pek uzun cümleler, yaqın tekrarlar).
- İhtiyariy qayta yazuv: **mahalliy** modelnen (OpenAI API'sine uyğun endpoint, yalıñız `localhost` üzerinde), ilkin ayarında qapalı.
- 27 tilde arayüz: 8 asıl til (ro, en, fr, it, es, pt, de, hu), Romaniyanıñ milliy azlıq tilleri ve 0.5.0’nıñ yañılığı olaraq esperanto ile latin tili. Arayüz tili teşkerilgen tilden bağımsızdır.

Qısqa tuşlar: `Alt+Shift+F` aktiv sahadaki er şeyni tüzetir, `Alt+Shift+E` ERATA'nı şimdiki saytta açar yaki qapatır. Klaviatura: Alt+Shift+Boşluq teklifler · Alt+Shift+M menü · Esc qapat.

## Bütün secimler ve imkânlar
Sazlap yaki qullanıp olğan er şey bir yerde.

- **Tekşerüv kategoriyaları.** Imlâ, grammatika, noqta-işaretler, tipografiya ve üslüp ayrı-ayrı açılıp qapatıla.
- **Tiller.** Er abzaçta ög-özünden tanıtuv yaki saha içün mecburiy til (saha menüsi, Metin stüdiyası); ögünden til; İngilizce variantı: US + GB, yalnız US yaki yalnız GB.
- **Arayüz.** Tekşerilgen tilden serbest 27 arayüz tili; yidiş içün oñdan solğa tizilüv.
- **Üslüp işaretleri.** “Uzun cümle” eşigi (15–120 söz, ögünden 40) ve yaqın tekrarlar içün işaretler.
- **Şahsiy lüğat ve eş-itmemek.** Söz qoşmaq, bir uyarını eş-itmemek, bir qaideni qapatmaq (sazlamalardan tekrar açıla), ERATA’nı saytta qapatmaq; umumiy açma/qapatma tüymesi.
- **Öz qaideler.** Nümüne, deñiştirme, haber ve til ile öz regex qaidelerin; emniyetsiz yaki pek murekkep nümüneler redd etile.
- **Lüğatlar.** 27 tilniñ er birisiniñ lüğat alı; Hunspell lüğatını ithal etmek (.aff + .dic yaki ZIP/.oxt/.xpi) ve soñra çıqarmaq; qısmiy söz tizmeleri ile istege bağlı imlâ.
- **Er şeyni tüzet ve diakritikler.** “Er şeyni tüzet”, diakritikalarnı keri qaytarmaq (ro, fr, es, pt) ve kopiyalama tüymeli Metin stüdiyası saifesi.
- **Yerli ğayrı yazuv.** Ögünden qapalı: model adı ve yalnız localhost’taki bir adres; brauzer izin soray.
- **Sahada.** Sahadaki nişannı açmaq yaki qapatmaq; brauzerniñ ögünden imlâ tekşerüvini gizlemek; `data-erata="off"` işaretli sahalar atlana.
- **Yedek nusha.** Bütün sazlamalarnı JSON dosyası olaraq ihraç ve ithal etmek.
- **Qısqa tuşlar.** Alt+Shift+F er şeyni tüzet · Alt+Shift+E bu saytta aç/qapat · Alt+Shift+Boşluq teklifler · Alt+Shift+M menü · Esc qapat.
- **Erişilebilirlik.** İşaretler çizgi şekili ile ayırıla; arayüz sistemniñ qaranğı temasını, yüksek qarşılıqnı, mecburiy renklerni ve azaltılğan areketni ketkere; klaviatura ile qullanmaq mümkün; tüzetmeler ekran oquvcılarğa bildirile.

## Desteklengen tiller — aqiqatta neler bar
0.5.0’dan berli 27 tilniñ er biriniñ quruluşlı lugatı bar, amma keyfiyet, yaş ve ruhsat pek fark etkenler. Cedvel `dict/meta.json` dosyasından yaratıla (`dict/LICENSES.md` ile bir ola asıl menba); “Qaideler” tilge ait qaide ob’ektlerini sayıp çıqara.

| Til | Yazılış | Lugat versiyası | Menba tarihi | Qullanılğan ruhsat | Keyfiyet | Qaideler |
|---|---|---|---|---|---|---|
| English (en) | quruluşlı | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | tam | 5 |
| Română (ro) | quruluşlı | 3.3.10 | 2026-07-27 | MPL-1.1 | tam | 18 |
| Français (fr) | quruluşlı | 7.7 | 2026-07-04 | MPL-2.0 | tam | 5 |
| Italiano (it) | quruluşlı | 5.1.1 | 2022-11-11 | GPL-3.0 | tam | 11 |
| Español (es) | quruluşlı | 2.9 | 2025-02-13 | MPL-1.1 | tam | 3 |
| Português (pt) | quruluşlı | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | tam | 2 |
| Deutsch (de) | quruluşlı | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | tam | 13 |
| Magyar (hu) | quruluşlı | 1.9 | 2025-12-16 | MPL-2.0 | tam | 12 |
| Українська (uk) | quruluşlı | 6.7.5 | 2026-02-25 | MPL-1.1 | tam | 15 |
| Türkçe (tr) | quruluşlı | 1.1.1 | 2023-12-30 | MPL-2.0 | tam | 13 |
| Qırımtatarca (crh) | quruluşlı, kendiliginden öçük | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | söz tizmesi | 6 |
| Русский (ru) | quruluşlı | 1.0.9 | 2026-08-19 | MPL-2.0 | tam | 15 |
| Српски (sr) | quruluşlı | 2019-04 | 2019-04-20 | MPL-2.0 | tam | 13 |
| Slovenčina (sk) | quruluşlı | 2.4.8 | 2024-09-13 | MPL-1.1 | tam | 11 |
| Български (bg) | quruluşlı | 4.x | 2018-06-29 | GPL-2.0 | tam | 14 |
| Hrvatski (hr) | quruluşlı | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | tam | 12 |
| Ελληνικά (el) | quruluşlı | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | tam | 12 |
| ייִדיש (yi) | quruluşlı | 9f537e5 | 2017-05-11 | GPL-3.0 | tam | 6 |
| Čeština (cs) | quruluşlı | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | tam | 13 |
| Polski (pl) | quruluşlı | 20260511 | 2026-06-10 | MPL-1.1 | tam | 11 |
| Հայերեն (hy) | quruluşlı | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | tam | 13 |
| Русиньскый (rue) | quruluşlı, kendiliginden öçük | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | söz tizmesi | 6 |
| Shqip (sq) | quruluşlı | 1.26.11 | 2026-11-06 | GPL-3.0 | tam | 9 |
| Македонски (mk) | quruluşlı | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | tam | 10 |
| Romani (rmy) | quruluşlı, kendiliginden öçük | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | söz tizmesi | 5 |
| Esperanto (eo) | quruluşlı | 2021-04 | 2021-04-11 | GPL-2.0 | tam | 11 |
| Latina (la) | quruluşlı | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | tam | 5 |

- **Keyfiyet.** *Tam* — asıl Hunspell lugatı. *Söz tizmesi* (crh, rmy, rue) — bu proyekt serbest menbalardan tertiplegen qısmiy tizme: aynı saha metininiñ taqriben %92–94’ini, texnik metinniñ ise sadece %44–67’sini qaplay. Bu üç tilde yazılış teşkerüvi **kendiliginden öçük**; ayarlardan açsañız, sadece sessiz işaretler köstere ve yañlış alarmlar köbek ola.
- **Ruhsatlar.** Lugatlar — öz ruhsatlarına tabi üçünci taraf malümatıdır, Apache-2.0 degil. Bir qaçı sadece GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) ve UTF-8’ge çevirmekten ğayrı deñiştirilmey GPL altında bere; müellifler birqaç ruhsat teklif etken yerde, sutun ERATA’nıñ tarqatqan ruhsatını köstere. Tafsilât: [dict/LICENSES.md](dict/LICENSES.md). hr içün asıl dosyada tek “LGPL/SISSL” yazılğan; yani LGPL versiyası (2.1) orada köstermegen.
- **Qaideler.** Er til ayrıca 12 umumiy qaide ve 2 üslüp teşkerüvi ala. Sanlar qaide ob’ektlerini sayıp çıqara (çoqusı birqaç nümüneni birleştire) ve doğrulıq aqqında bir şey aytmay; en derin romança, en, es, pt, fr, la ve rmy’de ise sadece birqaçı bar.
- Er bir diger Hunspell lugatı `.aff` + `.dic` jübü olaraq yaki bir jüpni ihtiva etken ZIP/`.oxt`/`.xpi` paketi olaraq içeri alına bile; til tanıtqıcı sadece yuqarıdaki 27 tilni bile. Hafızada eñ çoq dört lugat qala (LRU); sıqılğan paket taqriben 37 MB.

## Tercimeler
Arayüz, bu README ve tanıştırma saifesi 27 tilde bar. Olarnıñ sekizi (ro, en, fr, it, es, pt, de, hu) proyektniñ asıl tilleridir; on yedisi 0.4.0’da, ekisi (esperanto ve latin) 0.5.0’da qoşuldı. **Maşina tercimesi, ana tilinde laf etken kişi tarafından alâ teşkerilmedi. Tüzetmeler memnuniyetnen qabul etilir: https://github.com/chiuta/ERATA/issues** Eñ aşağı añışlıq: rusin, romani, qırımtatar, yidiş ve latin; orta: ermeni ve arnavut. `docs/l10n/` altındaki vesiqalar da maşina tercimesidir ve ingliz metni esas sayıla. Arayüzni tercime etmek yazılış teşkerüvini qoşmay: aqiqatında neler teşkerile — yuqarıdaki cedvelde.

## Mahremiyet
Bütün tekşerüv keñeytmeniñ içinde keçer. ERATA serveri, hesap, telemetriya yaki analitika yoq, keñeytme hiç bir şebeke icazetini de istemez. Tek istisna — ihtiyariy, ilkin ayarında qapalı mahalliy qayta yazuvdır: o, siz saylağan `localhost`/`127.0.0.1` endpoint'ine bir cümle yiberip bile. Ayarlar, şahsiy luğat ve import etilgen luğatlar cihazıñızdaki `storage.local` ve IndexedDB içinde qalır. Parol, e-poçta ve kart sahaları, şeyle de `data-erata="off"` ile işaretlengen sahalar nazarğa alınmaz. Bundan ğayrı, popup’taki “Yañı versiyanı tekşer” dögmesi yalıñız basqanıñızda `api.github.com` adresinden versiyalar cedvelini soray: GitHub o vaqıt IP adresiñizni körer, metniñiz ise yiberilmez. Tafsilât: [PRIVACY.md](PRIVACY.md).

## Quruv
Şimdilik ERATA menba kodundan build etilir.
```bash
npm i && npm run dicts && npm run build
```
- **Telepler:** Chromium esaslı brauzerler (Chrome, Edge, Opera) 120 yaki daha yañı versiya; Firefox 142 yaki daha yañı; Safari 17 yaki daha yañı (tekşerilmegen).
- **Chrome / Edge / Opera:** `chrome://extensions` saifesini açıñız, “Developer mode” rejimini açıñız, “Load unpacked” saylañız ve `dist/chrome` papkasını saylañız.
- **Firefox:** `about:debugging` saifesini açıñız, “Load Temporary Add-on” saylañız ve `dist/firefox/manifest.json` faylını saylañız.
- **Safari (Xcode vastasınen, yalıñız macOS):** `xcrun safari-web-extension-converter dist/safari`, soñra yaratılğan Xcode proyektini build etip çalıştırıñız. Safari versiyası müellif tarafından **sınalmağan**; baqıñız [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA, LanguageTool'nıñ yaki başqa er bir tekşericiniñ kodundan, qaidelerinden (XML/Java), malümatlarından yaki mesaj metinlerinden hiç bir şeyni özünde saqlamaz ve ondan hiç bir şey almaz. Hunspell parseri, qaideler, til añıqlayıcı ve teklif algoritmaları açıq format tasvirlerinden ve grammatika ile tipografiya haqqında umumiy bilgilerden sıfırdan yazılğandır. Birge berilgen luğatlar öz litsenziyaları olğan müstaqil Hunspell proyektleridir ([dict/LICENSES.md](dict/LICENSES.md)). Tam usul: [CLEANROOM.md](CLEANROOM.md).

## Alternativlernen qıyaslav (qısqa ve samimiy)
Menbalar ve eskertüvlernen tam metin: [docs/COMPARISON.md](docs/COMPARISON.md). Raqiplerge ait malümatlar 18 noyabr 2026 senesinde açıq saifelerden toplanğan; orada *tasdiqlanmağan* dep işaretlengen er şey tasdiq etilmegendir.

- **LanguageTool, Grammarly, Microsoft Editor:** esas tillerde grammatika qaplaması çoq keñ (LanguageTool inglis, fransuz, alman, ispan ve portugal tilleri içün minglerce qaide sanını ilân eter), bundan ğayrı añlaşıqlıq ve qayta yazuv imkânları, Google Docs ve mobil destek. Olar metinni ilkin ayarında satıcılarnıñ bulutlarına yiberirler. ERATA yibermez.
- **Harper:** o da tamamen mahalliy ve pek faal, amma yalıñız inglis tili içün.
- **Brauzerniñ öz imlâ tekşerüvi:** esas rejimde mahalliy, yalıñız imlâ, grammatika yoq.
- **Vale ve LTeX+:** redaktorlar ve komanda satırı içün programmistler aletleri, brauzer keñeytmeleri degil.
- **ERATA nerede faydalı:** rumın, fransuz, ispan, portugal ve inglis tilleri içün imlâ tekşerüvini maqsatlı qaidelernen birleştirgen mahalliy brauzer keñeytmesi; diakritik işaretlerniñ restavratsiyası, kendi qaideler ve import etilgen luğatlar da bar. Rumın tili içün tapılğan menbalar, mevcut çözümlerniñ qıyaslanğanda zayıf olğanını köstere (Microsoft Editor'da yalıñız imlâ; LanguageTool proyekt saifesi rumın tili içün yaqında qaide deñişmesi köstermey); bu açıq beyanatlarğa dayanır, ölçüv testine degil.
- **Nerede yeñilir:** ERATA’da 27 tilge bölünğen taqriben 270 tilge ait qaide ob’ekti, ayrıca 12 umumiy qaide ve 2 üslüp teşkerüvi bar (qaba, teşkerilmegen ob’ekt sayımı); LanguageTool’da ise büyük tiller içün minglerce qaide bar. 0.4.0’dan berli qoşulğan tillerniñ çoqusında 5–15 qaide bar ve esasen lugat yazılışına dayana. Serbest korpusta kesinlik/tolulıq ölçümi yoq: baalav toplamlarını müellif yazdı.

## Belli sıñırlar
- Köpten berli qullanılğan tekşericilerge nisbeten grammatika qaideleri pek az; mevcut sözlerniñ yañlış qullanıluvı içün statistik qatlam yoq.
- Saha metniniñ yalıñız ilk 80 000 areketi tekşerile; qalğanı tekşerilmey.
- Google Docs yoq (canvas redaktor), mobil yoq, desktop yaki metin redaktorı integratsiyası yoq.
- Avtomatik brauzer testleri yalıñız Chromium'da işler. Firefox `web-ext lint`'ten keçer, amma burada brauzerde çalıştırılmağan. Safari sınalmağan.
- Qırımtatar, rusin ve romani tillerinde sadece qısmiy söz tizmeleri bar: yazılış teşkerüvi kendiliginden öçük ve açılğanda daha çoq yañlış alarm bere. Diger lugatlar yaş ve keyfiyet cihetinden fark ete (bazıları 2017–2019 yıllarındandır).
- Quruluşlı GPL lugatları Apache-2.0 degil, öz ruhsatları altında tarqatıla. Paket 30 lugat ihtiva etkeni içün sıqılğan alda taqriben 37 MB (açılğanda taqriben 150 MB).
- Arayüz ve vesiqa tercimeleri teşkerilmegen maşina tercimeleridir ve baalav toplamlarını müellif yazdı; bular serbest ölçü degil.
- Müstaqil erişilebilirlik auditi yoq.
- Proyekt yañı (ilk neşirler 18 noyabr 2026 tarihli): daa qullanıcı toplulığı yaki keçmiş tecribe yoq.

## İnkişaf
Node.js >= 24 kerek.
```bash
npm i            # bağlılıqlarnı quray
npm run dicts    # Hunspell lugatlarını dict/ ğa köçürir
npm test         # birim testleri
npm run build    # dist/chrome, dist/firefox, dist/safari yaratır
```
`npm run pack` ilâveten `.zip` arhivlerini yaratır.

## Qoşulğan luğatlar ve GPL

Luğatlar öz lisenziyaları olğan üçünci taraf malümatıdır (Apache-2.0 degil); bazıları tek GPL altındadır. Paketni yañıdan dağıtsañız, bu lisenziyalarğa riayet etmek kerek. Tam ve esas izaat (inglizce): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Litsenziya
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Baqıñız [LICENSE](LICENSE). Birge berilgen luğatlar öz litsenziyalarını saqlar ([dict/LICENSES.md](dict/LICENSES.md)).

## Destek
ERATA sizge faydalı olsa, onıñ inkişafına destek bermek mümkün: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Keyfiyet ve havfsızlıq

Zayıflıqlar aqqında haber: [SECURITY.md](SECURITY.md). Bağlılıqlarnıñ yañarması: Dependabot. Sınavlarnıñ alı aqqında qaydlar (inglizce): [README.md](README.md#quality-and-security).
