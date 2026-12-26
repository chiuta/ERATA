# ERATA — Prywatność

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · **Polski** · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Wersja: 0.5.2 · Ostatnia aktualizacja: 26 grudnia 2026

**Twój tekst nigdy nie opuszcza urządzenia.** ERATA nie ma serwera, konta, telemetrii ani analityki.

## Co rozszerzenie robi z tekstem
- Całe sprawdzanie (pisownia, gramatyka, interpunkcja, typografia, rozpoznawanie języka) odbywa się **lokalnie**, wewnątrz rozszerzenia. Tekst pola, w którym piszesz, jest odczytywany na stronach, na których działa rozszerzenie, i przekazywany wyłącznie własnemu skryptowi rozszerzenia w tle za pośrednictwem komunikacji rozszerzeń przeglądarki; nigdy nie jest wysyłany przez sieć.
- Słowniki wszystkich obsługiwanych języków to pliki dostarczane w samym rozszerzeniu. Są wczytywane z pakietu rozszerzenia przy pierwszym użyciu danego języka; nic nie jest pobierane.
- Rozszerzenie przy instalacji **nie żąda żadnego uprawnienia do sieci ani do hostów**; jedyne uprawnienie zdolne korzystać z sieci to opcjonalne, tylko dla localhost, opisane poniżej. Jego strony są zablokowane polityką bezpieczeństwa treści, która nie dopuszcza zdalnych skryptów, ramek ani danych, z wyjątkiem listy wersji z `api.github.com` (zob. niżej). Zautomatyzowany audyt dziennika sieciowego w Chromium nie odnotował żadnego zewnętrznego żądania rozszerzenia, a kompilacja kończy się błędem, jeśli kod zawiera jakiekolwiek inne wywołanie sieciowe, eval lub wstrzykiwanie HTML.
- Uprawnienia: `storage` i `activeTab`, a także skrypt treści na każdej stronie i w każdej ramce (`<all_urls>`); przeglądarki opisują to jako dostęp do Twoich danych na wszystkich witrynach. Skrypt reaguje tylko na edytowalne pola tekstowe i przekazuje ich tekst własnemu procesowi działającemu w tle w rozszerzeniu, nigdy witrynie ani zdalnemu serwerowi (zob. wyjątek poniżej).

## Jedyny opcjonalny wyjątek
- Funkcja „Przeredaguj za pomocą modelu lokalnego” jest **domyślnie wyłączona**. Po jej włączeniu wybrane przez użytkownika zdanie może zostać wysłane do punktu końcowego pod adresem `localhost` / `127.0.0.1`, skonfigurowanego samodzielnie przez użytkownika. O uprawnienie rozszerzenie prosi dopiero przy włączaniu tej funkcji, a żaden inny host nie jest dozwolony: akceptowane są tylko zwykłe adresy http na `localhost` / `127.0.0.1`, bez danych uwierzytelniających w adresie, a przekierowanie na jakikolwiek inny adres jest odrzucane.

## Sprawdzanie wersji uruchamiane przez użytkownika
- W okienku rozszerzenia jest przycisk „Sprawdź nową wersję”. Dopiero po jego naciśnięciu rozszerzenie pobiera z `api.github.com` publiczną listę wydań ERATA (lub tagów, jeśli wydań nie ma). GitHub widzi wtedy adres IP i zwykłe nagłówki żądania przeglądarki; nie są wysyłane tekst, ustawienia, słowniki ani pliki cookie, nic nie jest ściągane ani instalowane, a odpowiedź nie jest przechowywana.

## Co jest przechowywane i gdzie
- Ustawienia, słownik osobisty, własne reguły oraz zaimportowane słowniki są przechowywane w `storage.local` przeglądarki i w IndexedDB, wyłącznie na tym urządzeniu.
- Nic nie jest synchronizowane z kontem ani udostępniane autorowi.

## Pola, które nigdy nie są sprawdzane
- Pola hasła, e-maila, karty płatniczej, kodu jednorazowego, adresu i podobne pola tożsamości (rozpoznawane po typie, podpowiedziach autouzupełniania i nazwach z całych słów) oraz każde pole oznaczone `data-erata="off"` są ignorowane.
- Pole, które kiedykolwiek miało typ `password`, pozostaje wykluczone, także po użyciu przełącznika „pokaż hasło”.

## Zmiany między wersjami
- 0.5.2 (2026-12-26): przycisk „Sprawdź nową wersję” w okienku rozszerzenia; łączy się z `api.github.com` tylko po naciśnięciu.
- 0.5.0 (2026-11-28): słowniki wszystkich 27 języków są dołączone do pakietu; są to pliki lokalne i nie wiążą się z żadnym zbieraniem danych.
- 0.4.0 (2026-11-27): audyt dziennika sieci; bardziej rygorystyczna obsługa pól haseł.
- 0.3.0 (2026-11-18): bez zmian w przetwarzaniu danych.

## Kontakt
Pytania i zgłoszenia: https://github.com/chiuta/ERATA/issues
