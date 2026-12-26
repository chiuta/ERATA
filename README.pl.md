# ERATA — korektor offline dla przeglądarki

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Wersja: 0.5.2 · Ostatnia aktualizacja: 26 grudnia 2026

ERATA to rozszerzenie przeglądarki, które sprawdza pisownię, gramatykę, interpunkcję i typografię **w całości na urządzeniu użytkownika**. Bez konta, bez serwera, bez telemetrii: tekst nigdy nie opuszcza komputera. Powstała metodą clean-room (zob. [CLEANROOM.md](CLEANROOM.md)) i jest wydana na licencji Apache-2.0.

## Funkcje
- Działa w polach `textarea`, `input` i `contenteditable`, także w edytorach tekstu sformatowanego. Podkreślenia są rysowane na osobnej warstwie i **nigdy nie modyfikują DOM strony**.
- **Rozpoznawanie języka w obrębie akapitu**, dzięki czemu fragmenty w obcych językach nie wywołują fałszywych alarmów.
- **Rozbudowana obsługa rumuńskiego:** ș/ț z przecinkiem zamiast cedylli, „să/sa”, „într-un”, „între 5 și 10”, przecinki przed „dar/însă”, nazwy miesięcy małą literą, pleonazmy, klityki i inne.
- **Przywracanie znaków diakrytycznych** (ro, fr, es, pt), stosowane tylko tam, gdzie poprawka jest jednoznaczna.
- Dostępne oznaczenia: rodzaje błędów różnią się kształtem linii (falista, ciągła, kreskowana, kropkowana), a nie tylko kolorem.
- Słownik osobisty, własne reguły regex, przełącznik dla poszczególnych witryn, import i eksport ustawień, import dowolnego słownika Hunspell.
- Strona Studio tekstu, „Popraw wszystko”, wskaźnik czytelności, dwie kontrole stylu (bardzo długie zdania, bliskie powtórzenia).
- Opcjonalne przeredagowanie za pomocą modelu **lokalnego** (punkt końcowy zgodny z OpenAI wyłącznie na `localhost`), domyślnie wyłączone.
- Interfejs w 27 językach: 8 podstawowych (ro, en, fr, it, es, pt, de, hu), języki mniejszości narodowych Rumunii oraz, nowość w 0.5.0, esperanto i łacina. Język interfejsu jest niezależny od sprawdzanego języka.

Skróty klawiszowe: `Alt+Shift+F` poprawia wszystko w aktywnym polu, `Alt+Shift+E` włącza lub wyłącza ERATA w bieżącej witrynie. Klawiatura: Alt+Shift+Spacja sugestie · Alt+Shift+M menu · Esc zamknij.

## Wszystkie opcje i funkcje
Wszystko, co można ustawić lub wykorzystać, w jednym miejscu.

- **Kategorie sprawdzania.** Ortografię, gramatykę, interpunkcję, typografię i styl można włączać i wyłączać osobno.
- **Języki.** Automatyczne wykrywanie dla każdego akapitu lub wymuszony język dla pola (menu pola, Studio tekstu); język domyślny; wariant angielskiego: US + GB, tylko US lub tylko GB.
- **Interfejs.** 27 języków interfejsu, niezależnych od sprawdzanego języka; układ od prawej do lewej dla jidysz.
- **Wskazówki stylistyczne.** Próg „długiego zdania” (15–120 słów, domyślnie 40) i podpowiedzi o bliskich powtórzeniach.
- **Słownik osobisty i ignorowanie.** Dodanie słowa, zignorowanie jednego zgłoszenia, wyłączenie reguły (ponowne włączenie w ustawieniach), wyłączenie ERATA na stronie; główny przełącznik.
- **Własne reguły.** Własne reguły regex ze wzorcem, zamiennikiem, komunikatem i językiem; niebezpieczne lub zbyt złożone wzorce są odrzucane.
- **Słowniki.** Stan słownika każdego z 27 języków; import słownika Hunspell (.aff + .dic lub ZIP/.oxt/.xpi) i późniejsze usunięcie; opcjonalna pisownia z częściowymi listami słów.
- **Popraw wszystko i znaki diakrytyczne.** „Popraw wszystko”, przywracanie znaków diakrytycznych (ro, fr, es, pt) i strona Studio tekstu z przyciskiem kopiowania.
- **Lokalne przepisywanie.** Domyślnie wyłączone: nazwa modelu i punkt końcowy tylko na localhoście; przeglądarka prosi o zgodę.
- **W polu.** Znaczek w polu włączony lub wyłączony; ukrycie wbudowanego sprawdzania pisowni przeglądarki; pola oznaczone `data-erata="off"` są pomijane.
- **Kopia zapasowa.** Eksport i import wszystkich ustawień jako pliku JSON.
- **Skróty.** Alt+Shift+F popraw wszystko · Alt+Shift+E włącz/wyłącz na tej stronie · Alt+Shift+spacja propozycje · Alt+Shift+M menu · Esc zamknij.
- **Dostępność.** Oznaczenia różnią się kształtem linii; interfejs podąża za ciemnym motywem, wysokim kontrastem, wymuszonymi kolorami i ograniczeniem ruchu w systemie; obsługa z klawiatury; poprawki są ogłaszane czytnikom ekranu.

## Obsługiwane języki — co naprawdę jest
Od 0.5.0 każdy z 27 języków ma wbudowany słownik, ale jakość, wiek i licencja bardzo się różnią. Tabela jest generowana z `dict/meta.json` (źródło prawdy, razem z `dict/LICENSES.md`); „Reguły” liczy obiekty-reguły specyficzne dla języka.

| Język | Pisownia | Wersja słownika | Data w źródle | Używana licencja | Jakość | Reguły |
|---|---|---|---|---|---|---|
| English (en) | wbudowany | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | pełny | 5 |
| Română (ro) | wbudowany | 3.3.10 | 2026-07-27 | MPL-1.1 | pełny | 18 |
| Français (fr) | wbudowany | 7.7 | 2026-07-04 | MPL-2.0 | pełny | 5 |
| Italiano (it) | wbudowany | 5.1.1 | 2022-11-11 | GPL-3.0 | pełny | 11 |
| Español (es) | wbudowany | 2.9 | 2025-02-13 | MPL-1.1 | pełny | 3 |
| Português (pt) | wbudowany | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | pełny | 2 |
| Deutsch (de) | wbudowany | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | pełny | 13 |
| Magyar (hu) | wbudowany | 1.9 | 2025-12-16 | MPL-2.0 | pełny | 12 |
| Українська (uk) | wbudowany | 6.7.5 | 2026-02-25 | MPL-1.1 | pełny | 15 |
| Türkçe (tr) | wbudowany | 1.1.1 | 2023-12-30 | MPL-2.0 | pełny | 13 |
| Qırımtatarca (crh) | wbudowany, domyślnie wyłączony | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | lista słów | 6 |
| Русский (ru) | wbudowany | 1.0.9 | 2026-08-19 | MPL-2.0 | pełny | 15 |
| Српски (sr) | wbudowany | 2019-04 | 2019-04-20 | MPL-2.0 | pełny | 13 |
| Slovenčina (sk) | wbudowany | 2.4.8 | 2024-09-13 | MPL-1.1 | pełny | 11 |
| Български (bg) | wbudowany | 4.x | 2018-06-29 | GPL-2.0 | pełny | 14 |
| Hrvatski (hr) | wbudowany | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | pełny | 12 |
| Ελληνικά (el) | wbudowany | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | pełny | 12 |
| ייִדיש (yi) | wbudowany | 9f537e5 | 2017-05-11 | GPL-3.0 | pełny | 6 |
| Čeština (cs) | wbudowany | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | pełny | 13 |
| Polski (pl) | wbudowany | 20260511 | 2026-06-10 | MPL-1.1 | pełny | 11 |
| Հայերեն (hy) | wbudowany | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | pełny | 13 |
| Русиньскый (rue) | wbudowany, domyślnie wyłączony | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | lista słów | 6 |
| Shqip (sq) | wbudowany | 1.26.11 | 2026-11-06 | GPL-3.0 | pełny | 9 |
| Македонски (mk) | wbudowany | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | pełny | 10 |
| Romani (rmy) | wbudowany, domyślnie wyłączony | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | lista słów | 5 |
| Esperanto (eo) | wbudowany | 2021-04 | 2021-04-11 | GPL-2.0 | pełny | 11 |
| Latina (la) | wbudowany | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | pełny | 5 |

- **Jakość.** *Pełny* to prawdziwy słownik Hunspell. *Lista słów* (crh, rmy, rue) to częściowa lista zbudowana przez ten projekt z wolnych źródeł: obejmuje około 92–94 % tekstu z tej samej dziedziny, ale tylko 44–67 % tekstu technicznego. Pisownia dla tych trzech języków jest **domyślnie wyłączona**; jeśli włączysz ją w opcjach, pokazuje tylko dyskretne wskazówki, z większą liczbą fałszywych alarmów.
- **Licencje.** Słowniki to dane stron trzecich na ich własnych licencjach, a nie Apache-2.0. Kilka z nich jest wyłącznie na GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) i jest dostarczanych na GPL, bez zmian poza przekodowaniem do UTF-8; gdy autorzy oferują kilka licencji, kolumna pokazuje tę, na której ERATA je redystrybuuje. Szczegóły: [dict/LICENSES.md](dict/LICENSES.md). W przypadku hr plik źródłowy podaje tylko „LGPL/SISSL”, więc wersja LGPL (2.1) nie jest tam określona.
- **Reguły.** Każdy język dostaje także 12 wspólnych reguł i 2 kontrole stylu. Liczby to obiekty-reguły (wiele łączy kilka wzorców) i nic nie mówią o poprawności; najgłębszy jest rumuński, a en, es, pt, fr, la i rmy mają tylko kilka.
- Dowolny inny słownik Hunspell można zaimportować jako parę `.aff` + `.dic` albo jako paczkę ZIP/`.oxt`/`.xpi` z jedną parą; wykrywacz języka zna tylko 27 języków powyżej. W pamięci zostają najwyżej cztery słowniki (LRU); spakowana paczka ma około 37 MB.

## Tłumaczenia
Interfejs, ten README i strona prezentacyjna istnieją w 27 językach. Osiem z nich (ro, en, fr, it, es, pt, de, hu) to języki podstawowe projektu; siedemnaście dodano w 0.4.0, a dwa (esperanto i łacinę) w 0.5.0. **Tłumaczenie maszynowe, jeszcze niezweryfikowane przez native speakera. Poprawki są mile widziane: https://github.com/chiuta/ERATA/issues** Najniższe zaufanie: rusiński, romski, krymskotatarski, jidysz i łacina; średnie: ormiański i albański. Dokumenty w `docs/l10n/` też są tłumaczone maszynowo, a rozstrzygający jest tekst angielski. Tłumaczenie interfejsu nie dodaje sprawdzania pisowni: co jest naprawdę sprawdzane, pokazuje tabela powyżej.

## Prywatność
Całe sprawdzanie odbywa się wewnątrz rozszerzenia. Nie ma serwera ERATA, konta, telemetrii ani analityki, a rozszerzenie nie żąda żadnych uprawnień sieciowych. Jedynym wyjątkiem jest opcjonalne lokalne przeredagowanie, domyślnie wyłączone, które może wysłać jedno zdanie do punktu końcowego pod adresem `localhost`/`127.0.0.1`, wskazanego przez użytkownika. Ustawienia, słownik osobisty i zaimportowane słowniki pozostają w `storage.local` i IndexedDB na urządzeniu użytkownika. Pola haseł, adresów e-mail i kart płatniczych oraz pola oznaczone `data-erata="off"` są pomijane. Osobno przycisk „Sprawdź nową wersję” w okienku rozszerzenia pobiera z `api.github.com` listę wydań, tylko po jego naciśnięciu: GitHub widzi wtedy Twój adres IP, a tekst nie jest wysyłany. Szczegóły: [PRIVACY.md](PRIVACY.md).

## Instalacja
Na razie ERATA jest budowana ze źródeł.
```bash
npm i && npm run dicts && npm run build
```
- **Wymagania:** przeglądarki oparte na Chromium (Chrome, Edge, Opera) w wersji 120 lub nowszej; Firefox 142 lub nowszy; Safari 17 lub nowszy (nietestowane).
- **Chrome / Edge / Opera:** otwórz `chrome://extensions`, włącz tryb dewelopera, wybierz „Załaduj rozpakowane” i wskaż `dist/chrome`.
- **Firefox:** otwórz `about:debugging`, wybierz „Załaduj tymczasowy dodatek” i wskaż `dist/firefox/manifest.json`.
- **Safari (przez Xcode, tylko macOS):** `xcrun safari-web-extension-converter dist/safari`, następnie zbuduj i uruchom wygenerowany projekt Xcode. Wersja dla Safari **nie była testowana** przez autora; zob. [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA nie zawiera i nie wywodzi niczego z kodu, reguł (XML/Java), danych ani tekstów komunikatów LanguageTool ani żadnego innego korektora. Parser Hunspella, reguły, detektor języka i algorytmy podpowiedzi zostały napisane od zera na podstawie publicznych opisów formatów oraz ogólnej wiedzy o gramatyce i typografii. Dołączone słowniki to niezależne projekty Hunspell z własnymi licencjami ([dict/LICENSES.md](dict/LICENSES.md)). Pełny opis metody: [CLEANROOM.md](CLEANROOM.md).

## Porównanie z alternatywami (krótko i uczciwie)
Pełne zestawienie ze źródłami i zastrzeżeniami: [docs/COMPARISON.md](docs/COMPARISON.md). Informacje o konkurencji zebrano z publicznych stron w dniu 2026-11-18; wszystko, co jest tam oznaczone jako *unverified* (niezweryfikowane), nie zostało potwierdzone.

- **LanguageTool, Grammarly, Microsoft Editor:** znacznie szersze pokrycie gramatyki w głównych językach (LanguageTool podaje liczby reguł rzędu tysięcy dla angielskiego, francuskiego, niemieckiego, hiszpańskiego i portugalskiego), a do tego funkcje poprawy jasności i przeredagowywania, Google Docs oraz urządzenia mobilne. Domyślnie wysyłają tekst do chmur dostawców. ERATA tego nie robi.
- **Harper:** również w pełni lokalny i bardzo aktywnie rozwijany, ale tylko dla angielskiego.
- **Natywne sprawdzanie pisowni w przeglądarce:** w trybie podstawowym lokalne, tylko pisownia, bez gramatyki.
- **Vale i LTeX+:** narzędzia dla programistów, do edytorów i wiersza poleceń, a nie rozszerzenia przeglądarki.
- **Gdzie ERATA się przydaje:** lokalne rozszerzenie przeglądarki łączące sprawdzanie pisowni i ukierunkowane reguły dla rumuńskiego, francuskiego, hiszpańskiego, portugalskiego i angielskiego z przywracaniem znaków diakrytycznych, własnymi regułami i importowanymi słownikami. W przypadku rumuńskiego znalezione źródła sugerują, że dotychczasowi gracze są stosunkowo słabi (Microsoft Editor sprawdza tylko pisownię; strona projektu LanguageTool nie pokazuje ostatnich zmian reguł dla rumuńskiego); odzwierciedla to publiczne wypowiedzi, a nie test porównawczy.
- **Gdzie przegrywa:** ERATA ma około 270 obiektów-reguł specyficznych dla języków, rozłożonych na 27 języków, plus 12 wspólnych reguł i 2 kontrole stylu (zgrubne, nieaudytowane zliczenie obiektów), wobec tysięcy reguł na duży język w LanguageTool; większość języków dodanych od 0.4.0 ma od 5 do 15 reguł i opiera się głównie na pisowni ze słownika. Nie ma pomiaru precyzji/pokrycia na niezależnym korpusie: zestawy oceny napisał autor.

## Znane ograniczenia
- Znacznie mniej reguł gramatycznych niż w korektorach z wieloletnią historią; brak warstwy statystycznej dla błędów polegających na użyciu poprawnego, lecz niewłaściwego wyrazu (real-word errors).
- Sprawdzane jest tylko pierwsze 80 000 znaków tekstu pola; reszta pozostaje niesprawdzona.
- Brak Google Docs (edytor oparty na canvas), urządzeń mobilnych oraz integracji z komputerem i edytorami tekstu.
- Automatyczne testy w przeglądarce działają tylko w Chromium. Firefox przechodzi `web-ext lint`, ale nie był tu uruchamiany w przeglądarce. Safari nie było testowane.
- Krymskotatarski, rusiński i romski mają tylko częściowe listy słów: pisownia jest domyślnie wyłączona, a po włączeniu daje więcej fałszywych alarmów. Pozostałe słowniki różnią się wiekiem i jakością (niektóre pochodzą z lat 2017–2019).
- Wbudowane słowniki GPL są dostarczane na własnych licencjach, a nie Apache-2.0. Paczka ma około 37 MB po spakowaniu (około 150 MB po rozpakowaniu), bo zawiera 30 słowników.
- Tłumaczenia interfejsu i dokumentów są niezweryfikowanymi tłumaczeniami maszynowymi, a zestawy oceny napisał autor, więc nie są niezależnym wzorcem.
- Brak niezależnego audytu dostępności.
- Projekt jest nowy (pierwsze wydania z 18 listopada 2026): nie ma jeszcze bazy użytkowników ani historii działania.

## Rozwój projektu
Wymaga Node.js >= 24.
```bash
npm i            # instaluje zależności
npm run dicts    # kopiuje słowniki Hunspell do dict/
npm test         # testy jednostkowe
npm run build    # tworzy dist/chrome, dist/firefox, dist/safari
```
`npm run pack` dodatkowo tworzy archiwa `.zip`.

## Dołączone słowniki a GPL

Słowniki to dane stron trzecich na własnych licencjach (nie Apache-2.0); kilka jest wyłącznie na GPL. Rozpowszechniając pakiet, trzeba przestrzegać tych licencji. Pełne i wiążące wyjaśnienie (po angielsku): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licencja
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Zob. [LICENSE](LICENSE). Dołączone słowniki zachowują własne licencje ([dict/LICENSES.md](dict/LICENSES.md)).

## Wsparcie
Jeśli ERATA jest przydatna, można wesprzeć jej rozwój: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Jakość i bezpieczeństwo

Zgłaszanie podatności: [SECURITY.md](SECURITY.md). Aktualizacje zależności: Dependabot. Uwagi o stanie testów (po angielsku): [README.md](README.md#quality-and-security).
