# ERATA — Gizlilik

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · **Türkçe** · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Sürüm: 0.5.0 · Son güncelleme: 28 Kasım 2026

**Metniniz cihazınızdan asla çıkmaz.** ERATA'nın sunucusu, hesabı, telemetrisi ve analitiği yoktur.

## Eklenti metninizle ne yapar
- Tüm denetimler (yazım, dil bilgisi, noktalama, tipografi, dil algılama) **yerel olarak**, eklentinin içinde çalışır.
- Desteklenen tüm dillerin sözlükleri, eklentinin içinde gelen dosyalardır. Bir dil ilk kez kullanıldığında eklenti paketinden yüklenirler; hiçbir şey indirilmez.
- Eklenti **hiçbir ağ izni** istemez. Chromium'da yapılan bir ağ günlüğü denetiminde eklentiden çıkan hiçbir dış istek kaydedilmemiştir.

## Tek isteğe bağlı istisna
- “Yerel bir modelle yeniden yaz” özelliği **varsayılan olarak kapalıdır**. Açarsanız, seçtiğiniz bir cümle, kendi yapılandırdığınız `localhost` / `127.0.0.1` üzerindeki bir uç noktaya gönderilebilir. İzin yalnızca özelliği etkinleştirdiğinizde istenir ve başka hiçbir ana makineye izin verilmez.

## Neler saklanır ve nerede
- Ayarlar, kişisel sözlüğünüz, kendi kurallarınız ve içe aktardığınız sözlükler tarayıcının `storage.local` alanında ve IndexedDB'de, yalnızca bu cihazda tutulur.
- Hiçbir şey bir hesapla eşitlenmez ve hiçbir şey yazarla paylaşılmaz.

## Hiçbir zaman denetlenmeyen alanlar
- Parola, e-posta ve ödeme kartı alanları ile `data-erata="off"` olarak işaretlenmiş her alan yok sayılır.
- Bir kez bile `password` türünde olmuş bir alan, “parolayı göster” düğmesi kullanıldıktan sonra bile kapsam dışında kalır.

## Sürümler arasındaki değişiklikler
- 0.5.0 (2026-11-28): 27 dilin tümünün sözlükleri pakete dahildir; bunlar yerel dosyalardır ve herhangi bir veri toplama eklemez.
- 0.4.0 (2026-11-27): ağ günlüğü denetimi; parola alanlarının daha sıkı ele alınması.
- 0.3.0 (2026-11-18): veri işlemede değişiklik yok.

## İletişim
Sorular ve bildirimler: https://github.com/chiuta/ERATA/issues
