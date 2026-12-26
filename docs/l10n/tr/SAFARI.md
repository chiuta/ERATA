# Safari'de ERATA (test edilmedi)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · **Türkçe** · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Sürüm: 0.5.2 · Son güncelleme: 26 Aralık 2026

**Uyarı:** Safari derlemesi yazar tarafından test edilmemiştir. macOS ve Xcode gerektirir.

## Derleme
1. Eklentiyi derleyin: `npm ci && npm run dicts && npm run build`. Sonuç `dist/safari` içindedir.
2. Bunu bir Xcode projesine dönüştürün:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Oluşturulan Xcode projesini açın ve bir imzalama ekibi seçin (dağıtım için bir Apple Developer hesabı; kişisel kullanım için “Sign to Run Locally”).
4. Uygulamayı çalıştırın, ardından Safari → Settings → Extensions (Ayarlar → Uzantılar) bölümünü açın, ERATA'yı etkinleştirin ve web sitelerine erişim izni verin.
5. Geliştirme için: Safari → Develop → “Allow Unsigned Extensions” (Geliştir → “İmzasız Uzantılara İzin Ver”).

## Olası sınırlamalar
- Klavye kısayolları (`commands`) yok sayılabilir; bunun yerine açılır pencereyi kullanın.
- Yerel yeniden yazma (localhost) için `optional_permissions` desteklenmeyebilir.
- Service worker veya arka plan sayfası daha agresif biçimde durdurulabilir; sözlükler gerektiğinde yeniden yüklenir.
- Doğrulanmadı: `contenteditable` içindeki alt çizgiler ve sözlük içe aktarma (IndexedDB).
