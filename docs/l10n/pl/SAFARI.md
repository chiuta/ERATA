# ERATA w przeglądarce Safari (nietestowane)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · **Polski** · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Wersja: 0.5.1 · Ostatnia aktualizacja: 28 listopada 2026

**Ostrzeżenie:** kompilacja dla Safari nie została przetestowana przez autora. Wymaga systemu macOS i Xcode.

## Budowanie
1. Zbuduj rozszerzenie: `npm ci && npm run dicts && npm run build`. Wynik znajduje się w `dist/safari`.
2. Przekonwertuj je na projekt Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Otwórz wygenerowany projekt Xcode i wybierz zespół podpisujący (konto Apple Developer do dystrybucji; „Sign to Run Locally” do użytku osobistego).
4. Uruchom aplikację, a następnie otwórz Safari → Settings → Extensions (Ustawienia → Rozszerzenia), włącz ERATA i przyznaj dostęp do witryn.
5. Na potrzeby programowania: Safari → Develop → „Allow Unsigned Extensions” (Zezwalaj na niepodpisane rozszerzenia).

## Możliwe ograniczenia
- Skróty klawiaturowe (`commands`) mogą być ignorowane; zamiast nich użyj wyskakującego okienka.
- `optional_permissions` dla lokalnego przeredagowania (localhost) mogą nie być obsługiwane.
- Service worker lub strona w tle mogą być zatrzymywane bardziej agresywnie; słowniki są w razie potrzeby wczytywane ponownie.
- Niezweryfikowane: podkreślenia w `contenteditable` oraz import słowników (IndexedDB).
