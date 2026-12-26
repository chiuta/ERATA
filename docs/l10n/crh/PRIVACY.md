# ERATA — Mahremiyet

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · **Qırımtatarca** · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versiya: 0.5.2 · Soñki yañartuv: 26 dekabr 2026

**Metniñiz cihazıñızdan asla çıqmaz.** ERATA'nıñ serveri, hesabı, telemetriyası ve analitikası yoq.

## Keñeytme metniñiznen ne yapa
- Bütün tekşerüv (imlâ, grammatika, punktuatsiya, tipografiya, tilni añıqlav) **mahalliy olaraq**, keñeytmeniñ içinde işley. Yazğan sahañıznıñ metni eklentiniñ çalışqan sahifelerinde oqulır ve tek brauzerniñ eklenti mesajlaşuvı vasıtasınen eklentiniñ öz arqa plan betine berilir; ağ üzerinden asla yollanmay.
- Desteklengen bütün tillerniñ luğatları keñeytmeniñ içinde kelgen fayllardır. Til birinci kere qullanılğanda olar keñeytme paketinden yüklenir; iç bir şey yüklep alınmaz.
- Eklenti qurulğanda **ağ yaki sunucı izni istemey**; ağğa çıqa bilgen yalğız izin aşağıda tasvirlengen ihtiyariy, tek localhost içün olğanıdır. Sahifeleri uzaq bet, çerçeve yaki malümat qabul etmegen bir mündericeniñ emniyet siyasetinen qulfalanğan; tek istisna `api.github.com` adresinden alınğan versiyalar cedvelidir (aşağığa baqıñız). Chromium’da avtomatik ağ jurnalı tekşerüvi eklentiden hiç bir tış taleb qayd etmedi, ve kodda başqa ağ çağırışı, eval yaki HTML kirsetüvi olsa yığma muvafaqiyetsiz olur.
- İcazetler: `storage` ve `activeTab`, ayrıca er saifede ve çerçevede çalışqan bir mündericeli skript (`<all_urls>`); brauzerler bunı episi veb-saytlardaki malümatıñıznen irişim kibi tasvirley. Skript yalıñız tüzetilebilir metin sahalarına cevap bere ve olarnıñ metnini keñeytmeniñ öz arqa plan jarayanına yetkize, hiç bir veb-saytqa yaki uzaq serverge degil (aşağıdaki istisnağa baqıñız).

## Yekâne ihtiyariy istisna
- «Mahalliy modelnen qayta yaz» imkânı **ögden belgilengen alda söndürilgen**. Onı yaqsañız, siz saylağan cümle özüñiz sazlağan `localhost` / `127.0.0.1` üzerindeki endpointke yiberile bilir. Ruhset tek imkânnı yaqqanıñızda istenilir, başqa iç bir hostqa ruhset berilmez: tek `localhost` / `127.0.0.1` üzerindeki oñay http adreslerine izin berilir, adreste kimlik malümatı olmaz ve başqa adreske yöneltüv ret etilir.

## Özüñiz başlatqan versiya tekşerüvi
- Popup’ta “Yañı versiyanı tekşer” dögmesi bar. Eklenti yalıñız oña basqanıñızda `api.github.com` adresinden ERATA versiyalarınıñ açıq cedvelini (versiya olmasa, etiketlerni) soray. GitHub o vaqıt IP adresiñizni ve brauzeriñizniñ adetiy taleb serlevalarını körer; metin, ayar, luğat yaki cookie yiberilmez, iç bir şey endirilmez ve qurulmaz, cevap saqlanmaz.

## Ne saqlana ve qayda
- Ayarlar, şahsiy luğatıñız, öz qaideleriñiz ve import etken luğatlarıñız brauzerniñ `storage.local` saqlav yerinde ve IndexedDB'de, tek bu cihazda tutulır.
- İç bir şey hesapnen sinhronizatsiya etilmez ve iç bir şey müellifnen paylaşılmaz.

## İç bir vaqıt tekşerilmegen sahalar
- Parol, e-poçta, töleme kartı, bir kerelik kod, adres ve oşağan kimlik saaları (tür, avtomatik toldurma işaretleri ve bütün sözlü adlar boyunca tanılır) ve ayrıca `data-erata="off"` ile işaretlengen er saa nazara alınmay.
- Bir kere olsa da `password` türünde olğan saha, «parolni köster» dögmesi basılğan soñ bile, tekşerüvden tış qalır.

## Versiyalar arasındaki deñişmeler
- 0.5.2 (2026-12-26): popup’ta “Yañı versiyanı tekşer” dögmesi; `api.github.com` adresine yalıñız basqanıñızda bağlanır.
- 0.5.0 (2026-11-28): 27 tilniñ episiniñ luğatları paketke kirsetilgen; olar mahalliy fayllardır ve iç bir malümat toplavnı qoşmaz.
- 0.4.0 (2026-11-27): ağ jurnalınıñ auditi; parol sahalarınıñ daa sıqı işlenüvi.
- 0.3.0 (2026-11-18): malümatnıñ işlenüvinde deñişme yoq.

## Alâqa
Sualler ve bildirüvler: https://github.com/chiuta/ERATA/issues
