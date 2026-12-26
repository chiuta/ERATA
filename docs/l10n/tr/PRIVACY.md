# ERATA — Gizlilik

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · **Türkçe** · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Sürüm: 0.5.2 · Son güncelleme: 26 Aralık 2026

**Metniniz cihazınızdan asla çıkmaz.** ERATA'nın sunucusu, hesabı, telemetrisi ve analitiği yoktur.

## Eklenti metninizle ne yapar
- Tüm denetimler (yazım, dil bilgisi, noktalama, tipografi, dil algılama) **yerel olarak**, eklentinin içinde çalışır. Yazdığınız alanın metni, eklentinin çalıştığı sayfalarda okunur ve yalnızca tarayıcının eklenti mesajlaşması üzerinden eklentinin kendi arka plan betiğine verilir; ağ üzerinden asla gönderilmez.
- Desteklenen tüm dillerin sözlükleri, eklentinin içinde gelen dosyalardır. Bir dil ilk kez kullanıldığında eklenti paketinden yüklenirler; hiçbir şey indirilmez.
- Eklenti kurulurken **hiçbir ağ veya sunucu izni istemez**; ağa erişebilen tek izin, aşağıda anlatılan isteğe bağlı, yalnızca localhost için olandır. Sayfaları, uzak betik, çerçeve veya veriye izin vermeyen bir içerik güvenliği ilkesiyle kilitlenmiştir; tek istisna `api.github.com` adresinden alınan sürüm listesidir (aşağıya bakın). Chromium’da otomatik bir ağ günlüğü denetimi eklentiden hiçbir dış istek kaydetmedi ve kodda başka herhangi bir ağ çağrısı, eval veya HTML enjeksiyonu varsa derleme başarısız olur.
- İzinler: `storage` ve `activeTab`, ayrıca her sayfada ve çerçevede çalışan bir içerik betiği (`<all_urls>`); tarayıcılar bunu tüm web sitelerindeki verilerinize erişim olarak tanımlar. Betik yalnızca düzenlenebilir metin alanlarına tepki verir ve metinlerini uzantının kendi arka plan sürecine iletir; hiçbir zaman bir web sitesine veya uzak bir sunucuya değil (aşağıdaki istisnaya bakın).

## Tek isteğe bağlı istisna
- “Yerel bir modelle yeniden yaz” özelliği **varsayılan olarak kapalıdır**. Açarsanız, seçtiğiniz bir cümle, kendi yapılandırdığınız `localhost` / `127.0.0.1` üzerindeki bir uç noktaya gönderilebilir. İzin yalnızca özelliği etkinleştirdiğinizde istenir ve başka hiçbir ana makineye izin verilmez: yalnızca `localhost` / `127.0.0.1` üzerindeki düz http adreslerine izin verilir, adreste kimlik bilgisi olamaz ve başka bir adrese yönlendirme reddedilir.

## Sizin başlattığınız sürüm denetimi
- Açılır pencerede bir “Yeni sürümü denetle” düğmesi vardır. Eklenti yalnızca ona bastığınızda `api.github.com` adresinden ERATA sürümlerinin herkese açık listesini (sürüm yoksa etiketleri) ister. GitHub o sırada IP adresinizi ve tarayıcınızın olağan istek başlıklarını görür; metin, ayar, sözlük veya çerez gönderilmez, hiçbir şey indirilmez ya da kurulmaz ve yanıt saklanmaz.

## Neler saklanır ve nerede
- Ayarlar, kişisel sözlüğünüz, kendi kurallarınız ve içe aktardığınız sözlükler tarayıcının `storage.local` alanında ve IndexedDB'de, yalnızca bu cihazda tutulur.
- Hiçbir şey bir hesapla eşitlenmez ve hiçbir şey yazarla paylaşılmaz.

## Hiçbir zaman denetlenmeyen alanlar
- Parola, e-posta, ödeme kartı, tek kullanımlık kod, adres ve benzeri kimlik alanları (tür, otomatik doldurma ipuçları ve tam sözcük adlarıyla tanınır) ile `data-erata="off"` ile işaretlenmiş her alan yok sayılır.
- Bir kez bile `password` türünde olmuş bir alan, “parolayı göster” düğmesi kullanıldıktan sonra bile kapsam dışında kalır.

## Sürümler arasındaki değişiklikler
- 0.5.2 (2026-12-26): açılır pencerede “Yeni sürümü denetle” düğmesi; `api.github.com` adresine yalnızca bastığınızda bağlanır.
- 0.5.0 (2026-11-28): 27 dilin tümünün sözlükleri pakete dahildir; bunlar yerel dosyalardır ve herhangi bir veri toplama eklemez.
- 0.4.0 (2026-11-27): ağ günlüğü denetimi; parola alanlarının daha sıkı ele alınması.
- 0.3.0 (2026-11-18): veri işlemede değişiklik yok.

## İletişim
Sorular ve bildirimler: https://github.com/chiuta/ERATA/issues
