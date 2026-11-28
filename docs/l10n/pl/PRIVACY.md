# ERATA — Prywatność

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · **Polski** · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Wersja: 0.5.0 · Ostatnia aktualizacja: 28 listopada 2026

**Twój tekst nigdy nie opuszcza urządzenia.** ERATA nie ma serwera, konta, telemetrii ani analityki.

## Co rozszerzenie robi z tekstem
- Całe sprawdzanie (pisownia, gramatyka, interpunkcja, typografia, rozpoznawanie języka) odbywa się **lokalnie**, wewnątrz rozszerzenia.
- Słowniki wszystkich obsługiwanych języków to pliki dostarczane w samym rozszerzeniu. Są wczytywane z pakietu rozszerzenia przy pierwszym użyciu danego języka; nic nie jest pobierane.
- Rozszerzenie nie żąda **żadnych uprawnień sieciowych**. Audyt dziennika sieci w przeglądarce Chromium nie wykazał żadnych zewnętrznych żądań rozszerzenia.

## Jedyny opcjonalny wyjątek
- Funkcja „Przeredaguj za pomocą modelu lokalnego” jest **domyślnie wyłączona**. Po jej włączeniu wybrane przez użytkownika zdanie może zostać wysłane do punktu końcowego pod adresem `localhost` / `127.0.0.1`, skonfigurowanego samodzielnie przez użytkownika. O uprawnienie rozszerzenie prosi dopiero przy włączaniu tej funkcji, a żaden inny host nie jest dozwolony.

## Co jest przechowywane i gdzie
- Ustawienia, słownik osobisty, własne reguły oraz zaimportowane słowniki są przechowywane w `storage.local` przeglądarki i w IndexedDB, wyłącznie na tym urządzeniu.
- Nic nie jest synchronizowane z kontem ani udostępniane autorowi.

## Pola, które nigdy nie są sprawdzane
- Pola haseł, adresów e-mail i kart płatniczych oraz każde pole oznaczone `data-erata="off"` są pomijane.
- Pole, które kiedykolwiek miało typ `password`, pozostaje wykluczone, także po użyciu przełącznika „pokaż hasło”.

## Zmiany między wersjami
- 0.5.0 (2026-11-28): słowniki wszystkich 27 języków są dołączone do pakietu; są to pliki lokalne i nie wiążą się z żadnym zbieraniem danych.
- 0.4.0 (2026-11-27): audyt dziennika sieci; bardziej rygorystyczna obsługa pól haseł.
- 0.3.0 (2026-11-18): bez zmian w przetwarzaniu danych.

## Kontakt
Pytania i zgłoszenia: https://github.com/chiuta/ERATA/issues
