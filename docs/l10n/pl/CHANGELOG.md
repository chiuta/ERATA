# Dziennik zmian

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · **Polski** · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Wersja: 0.5.2 · Ostatnia aktualizacja: 26 grudnia 2026

## 0.5.2 — 2026-12-26
### Dodano
- Przycisk **„Sprawdź nową wersję”** w okienku rozszerzenia, we wszystkich 27 językach interfejsu. Dopiero po naciśnięciu pobiera z `api.github.com` listę wydań i informuje, czy jest nowsze; nic nie jest ściągane ani instalowane. GitHub widzi wtedy Twój adres IP. Polityka bezpieczeństwa treści pozwala teraz także na połączenia z `api.github.com` i z żadnym innym adresem zewnętrznym; bez nowych uprawnień.

## 0.5.1 — 2026-11-28
### Zmieniono
- **Audyt bezpieczeństwa.** Komunikacja między skryptem strony a skryptem w tle jest ograniczona; polityka bezpieczeństwa treści blokuje strony rozszerzenia (bez zdalnych skryptów, ramek i danych); opcjonalne przeformułowanie lokalnym modelem przyjmuje tylko zwykłe adresy http `localhost` / `127.0.0.1`, bez danych uwierzytelniających, i odrzuca przekierowania; kompilacja jest powtarzalna i kończy się błędem przy każdym innym wywołaniu sieciowym, eval lub wstrzykiwaniu HTML; `LICENSE` i `NOTICE` są w pakiecie; akcje CI są przypięte do SHA commitów.
- **Licencje słowników.** Do każdego słownika dołączane są informacje o licencji; bułgarski jest teraz dystrybuowany na GPL-2.0 (przypięta rewizja źródła zawiera tylko ten tekst; potrójną licencję potwierdzają wyłącznie metadane npm) i trafia na listę „tylko GPL”; dla chorwackiego README zaznacza, że wersja LGPL nie jest określona w źródle.

### Naprawiono
- **Dokumentacja, tłumaczenia i strona:** polecenie instalacji dla Safari (`dist/safari`), nieaktualne lub niezweryfikowane twierdzenia w porównaniach, rozmiary i wersje, wiersz z wymaganiami, poprawki mieszanych alfabetów i terminologii w interfejsie i README, tekst o prywatności zgodny z rzeczywistymi uprawnieniami, znaczniki meta strony, układ od prawej do lewej i przepełnienie na małych ekranach.
- Różne poprawki z audytów silnika i rozszerzenia.

## 0.5.0 — 2026-11-28
### Dodano
- **27 języków**: do 25 języków z wersji 0.4.0 dołączają esperanto i łacina (interfejs, README, strona prezentacyjna, pakiety reguł, słowniki). Ich tłumaczenia są tłumaczeniami maszynowymi, których nie sprawdzili jeszcze rodzimi użytkownicy języka (najniższe zaufanie: łacina, a także rue, rmy, crh, yi; umiarkowane: hy, sq).
- **Dołączone słowniki Hunspell dla wszystkich 27 języków** (30 plików słowników: en-GB, pt-PT i serbski w alfabecie łacińskim są wariantami). Wcześniej dołączone były tylko ro, en, fr, es i pt. Każdy słownik zachowuje własną licencję, podaną wraz z wersją, datą publikacji źródła i SHA-256 w `dict/LICENSES.md` i `dict/meta.json`; kilka z nich jest wyłącznie na GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) i jest dystrybuowanych na GPL, a nie MIT.
- **Częściowe listy słów** zbudowane przez projekt z wolnych źródeł dla tatarskiego krymskiego, rusińskiego i romskiego (pokrycie około 92–94% tekstu z tej samej dziedziny, 44–67% tekstu technicznego). Sprawdzanie pisowni z nimi jest **domyślnie wyłączone**; opcja je włącza i pokazuje tylko dyskretne podpowiedzi.
- Własne pakiety reguł dla wszystkich 27 języków (około 270 obiektów reguł specyficznych dla języka plus 12 wspólnych i 2 kontrole stylu); pakiety dla niemieckiego i włoskiego urosły z kilku do 13 i 11 reguł. Rejestr jest generowany poleceniem `npm run rules`.
- **Import słownika z pliku ZIP** (`.zip`, `.oxt`, `.xpi`) zawierającego dokładnie jeden plik `.aff` i jeden `.dic`, obok pary plików; odczyt przez minimalny wbudowany czytnik ZIP, nic nie jest zapisywane na dysk.
- Wykrywanie języka rozszerzone na wszystkie 27 języków, ze zbiorem oceny krótkich fragmentów.
- Dokumentacja odświeżona: tabela w README generowana z `dict/meta.json`, `docs/COMPARISON.md` zaktualizowany, paski języków w każdym przetłumaczonym dokumencie (`node scripts/doc-bars.mjs`).

### Zmieniono
- Słowniki są ładowane leniwie, przy pierwszym użyciu języka, a w pamięci pozostają co najwyżej cztery (LRU, z ochroną niedawno używanych i twardym limitem), więc dokument w kilku językach nie ładuje ich ponownie przy każdym akapicie. Pakiet urósł z około 3 MB do około 37 MB po spakowaniu.
- Silnik Hunspell: wpisy homonimiczne zachowują własne flagi, kombinacje przedrostka i przyrostka, cyrkumfiksy, złożenia w czasie wielomianowym, greckie wielkie litery bez tonosu, tureckie przyrostki z apostrofem, opcjonalne makrony w łacinie, równoważne pisownie jidysz.

### Naprawiono
- Reguła językowa, która proponuje zamiennik dla tego samego zakresu, wygrywa teraz z ogólnym alarmem pisowni; zmiana samej wielkości liter nie jest już oferowana jako bezpieczna poprawka (nigdy w niemieckim, gdzie wielkie litery odróżniają rzeczowniki).
- Pisownia jest sprawdzana tylko dla słów zapisanych pismem języka akapitu; złożenia z łącznikiem zgłaszają tylko nieznane części.
- Reguły: naprawiono fałszywie pozytywne i fałszywie negatywne wyniki w kilku wspólnych regułach oraz w regułach dla niemieckiego i włoskiego.

### Znane braki
- Wszystkie tłumaczenia interfejsu i dokumentów są niezweryfikowanymi tłumaczeniami maszynowymi; rozstrzyga tekst angielski.
- Zbiory oceny pisze autor; brak niezależnego benchmarku. Pakiety reguł są w większości języków małe.
- Firefox jest sprawdzany lintem, nie uruchamiany; Safari nietestowany. Częściowe listy słów po włączeniu powodują więcej fałszywych alarmów.

## 0.4.1 — 2026-11-28
### Naprawiono
- Podkreślenia i karta po najechaniu były w elementach `<input>` w Chrome 159 przesunięte o margines wewnętrzny pola, ponieważ Chrome dla pól wejściowych zwraca przez `clientLeft`/`clientWidth` pole zawartości (a nie pole z marginesem wewnętrznym). Pole elementu jest teraz wyprowadzane w sposób działający przy obu zachowaniach. Znalezione przez uruchomienie audytu Chromium na nowszej przeglądarce w CI.
- Zestaw testów: antyaliasing podpikselowy (LCD) zostawiał czerwonawe obwódki, które testy pikseli na runnerze CI liczyły jako podkreślenia; audyt teraz go wyłącza i znów blokuje w CI. Zrzuty ekranu błędów i diagnostyka geometrii są zachowywane.

## 0.4.0 — 2026-11-27
### Dodano
- Interfejs, README i strona prezentacyjna w **25 językach**: 8 podstawowych plus języki mniejszości narodowych Rumunii (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Nowe 17 to tłumaczenia maszynowe, których nie sprawdzili jeszcze rodzimi użytkownicy języka (najniższe zaufanie: rue, rmy, crh, yi; umiarkowane: hy, sq). Metadane sklepów (`_locales`) tylko dla lokalizacji akceptowanych przez sklepy przeglądarek. Jidysz jest składany od prawej do lewej.
- Dostęp z klawiatury: `Alt+Shift+Space` otwiera sugestie przy kursorze, `Alt+Shift+M` otwiera menu pola; pułapka fokusu, Esc, przywracanie fokusu, zlokalizowane etykiety ARIA.
- `npm run eval`: precyzja/pełność/F1 na język i na regułę na oznaczonym zbiorze napisanym przez autora (niezależnym nie jest), fałszywe alarmy na 1000 słów na poprawnych korpusach napisanych przez autora, skuteczność wykrywania języka.
- Strona prezentacyjna jest teraz składana z `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); teksty interfejsu znajdują się w `extension/i18n/*.js`.

### Naprawiono (drugi audyt adwersaryjny)
- Silnik: czas kwadratowy dla danych wejściowych 1 MB (podział na zdania, kontekst słów, RO_SA): z ponad 120 s do poniżej 4 s; twardy budżet czasu.
- Hunspell: nieskończona pętla przy `REP ^`/`$`, wykładnicze złożenia, wolne sugestie francuskie (~1,2 s do ~0,2 s); uszkodzone słowniki/BOM/CRLF/UTF-16/w starszych kodowaniach ładują się z ostrzeżeniami zamiast zgłaszać wyjątek.
- Reguły: wyniki fałszywie pozytywne/negatywne w EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; nazwy własne i cytaty obcojęzyczne nie wywołują już alarmów pisowni; trzy nieidempotentne przypadki `fixAll`.
- Wykrywanie języka na krótkich fragmentach (3–50 słów): z 76,9% do 97,5% na zbiorze autora.
- Pamięć podręczna: kolizje sygnatur, nieaktualne wyniki po unieważnieniu, zatrucie przez wadliwy słownik; opcje są sanityzowane; niebezpieczne (ReDoS) reguły użytkownika są odrzucane w silniku i w rozszerzeniu, ze zlokalizowanym komunikatem.
- Rozszerzenie: interfejs niewidoczny pod modalnym `<dialog>`/popoverem/na pełnym ekranie (teraz w warstwie najwyższej); brakujące podkreślenia przy ścisłym CSP; błędna geometria przy transformacjach CSS, powiększeniu, tekście pionowym, RTL i przyciętych kontenerach przewijania; chroniona kompozycja IME, natywne cofanie i zaznaczenie; obsłużony uśpiony/osierocony service worker (ponowienie, plakietka „utracono połączenie”).
- Prywatność: pole hasła przełączone na tekst („pokaż hasło”) pozostaje wykluczone; wykrywanie pól wrażliwych używa `type`/`autocomplete`/`inputmode` zamiast szerokiego wyrażenia regularnego nazwy; dziennik sieciowy pokazuje 0 zewnętrznych żądań z rozszerzenia.
- Dostępność: paleta z kontrastem AA, poprawki forced-colors, stan „Sprawdzanie…”.

### Znane braki
- Komunikaty silnika (objaśnienia reguł) są zlokalizowane tylko w sprawdzanym języku/angielskim, nie w 25 językach interfejsu.
- Zbiory oceny pisze autor; brak niezależnego benchmarku. Brak sprawdzania pisowni dla węgierskiego i innych języków mniejszości: tłumaczenie interfejsu nie dodaje słownika.
- Firefox jest sprawdzany lintem, nie uruchamiany; Safari nietestowany. Obrócony contenteditable nie ma podkreśleń; maleńkie iframe przycinają kartę.

## 0.3.0 — 2026-11-18
- Audyt adwersaryjny silnika, reguł i rozszerzenia.
- Dodano `docs/COMPARISON.md`: adwersaryjne, oparte na źródłach porównanie z alternatywami (niezweryfikowane fakty są oznaczone).
- Interfejs dostępny w 8 językach: ro, en, fr, it, es, pt, de, hu.
- Dokumentacja w 8 językach (README.md plus README.ro/fr/it/es/pt/de/hu.md); README precyzyjnie podaje teraz, że ro, en, fr, es i pt mają dedykowane pakiety reguł, a de i it minimalne.
- Węgierski: tylko interfejs, jeszcze bez sprawdzania pisowni i bez reguł (podane otwarcie w dokumentacji).
- Dodano stronę prezentacyjną.
- Wiersz licencji zaktualizowany do „Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)”.

### Naprawiono
- Silnik: kwadratowy tokenizer na długich ciągach (4,7 s -> 47 ms), katastrofalny backtracking w SENTENCE_CAPITAL i RO_VIRGULA_DAR, rozwiązywanie nakładania w O(n^2), limit trafień na akapit, wyszukiwanie binarne w chronionych zakresach.
- Silnik: pamięć podręczna wyników jest teraz kluczowana całym słownikiem osobistym.
- Rozszerzenie: uszkodzone zapisane ustawienia są sanityzowane; niebezpieczne/ReDoS reguły regex użytkownika są odrzucane; import słownika toleruje nieznane kodowania (cp1250 itd.).
- UI: dodano włoski, portugalski, niemiecki i węgierski (8 języków), zlokalizowana nazwa/opis rozszerzenia (_locales).
- Znane braki: nawigacja samą klawiaturą po karcie/panelu, IME, przemieszczanie w zagnieżdżonych obszarach przewijania, kilka ciągów aria jeszcze niezlokalizowanych; węgierski nie ma jeszcze sprawdzania pisowni.

## 0.2.0 — 2026-11-18
- ro: 11 nowych reguł (klityki, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y”, wołacz, złożenia).
- pt: reguły; de i it: pakiety reguł (słownik importowany przez użytkownika).
- Cel budowania dla Safari (nietestowany) i workflow macOS.

## 0.1.0 — 2026-11-18
- Silnik clean-room: własny parser Hunspell, sugestie, wykrywanie języka na poziomie akapitu.
- Języki: ro, en (US/GB), fr, es, pt (pisownia); dedykowane reguły dla ro, en, fr, es.
- Przywracanie znaków diakrytycznych (ro/fr/es/pt) i „Popraw wszystko”.
- Rozszerzenie MV3: textarea, input, contenteditable; popup, ustawienia, Studio tekstu.
- Słownik osobisty, własne reguły (regex), import słowników Hunspell, opcjonalne lokalne przeformułowanie.
