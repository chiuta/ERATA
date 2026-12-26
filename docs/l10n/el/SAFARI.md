# ERATA στο Safari (δεν έχει δοκιμαστεί)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · **Ελληνικά** · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Έκδοση: 0.5.2 · Τελευταία ενημέρωση: 26 Δεκεμβρίου 2026

**Προειδοποίηση:** η έκδοση για Safari δεν έχει δοκιμαστεί από τον δημιουργό. Απαιτεί macOS και Xcode.

## Δημιουργία
1. Δημιουργήστε την επέκταση: `npm ci && npm run dicts && npm run build`. Το αποτέλεσμα βρίσκεται στο `dist/safari`.
2. Μετατρέψτε τη σε έργο Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Ανοίξτε το έργο Xcode που δημιουργήθηκε και επιλέξτε ομάδα υπογραφής (λογαριασμό Apple Developer για διανομή· «Sign to Run Locally» για προσωπική χρήση).
4. Εκτελέστε την εφαρμογή, έπειτα ανοίξτε Safari → Settings → Extensions (Ρυθμίσεις → Επεκτάσεις), ενεργοποιήστε το ERATA και παραχωρήστε πρόσβαση σε ιστότοπους.
5. Για ανάπτυξη: Safari → Develop → «Allow Unsigned Extensions» (Να επιτρέπονται οι μη υπογεγραμμένες επεκτάσεις).

## Πιθανοί περιορισμοί
- Οι συντομεύσεις πληκτρολογίου (`commands`) ενδέχεται να αγνοούνται· χρησιμοποιήστε στη θέση τους το αναδυόμενο παράθυρο.
- Τα `optional_permissions` για την τοπική αναδιατύπωση (localhost) ενδέχεται να μην υποστηρίζονται.
- Ο service worker ή η σελίδα παρασκηνίου ενδέχεται να διακόπτονται πιο επιθετικά· τα λεξικά φορτώνονται ξανά όταν χρειάζεται.
- Δεν έχουν επαληθευτεί: οι υπογραμμίσεις σε `contenteditable` και η εισαγωγή λεξικών (IndexedDB).
