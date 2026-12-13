# ERATA — Metodyka clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · **Polski** · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Wersja: 0.5.1 · Ostatnia aktualizacja: 28 listopada 2026

ERATA została napisana od zera. **Nie zawiera i nie wywodzi się z** kodu, reguł (XML/Java), danych ani tekstów komunikatów LanguageTool ani żadnego innego korektora.

## Co zrobiono
- **Silnik Hunspell** (`src/core/hunspell.js`) jest naszą własną implementacją formatu `.aff`/`.dic`, napisaną na podstawie publicznego opisu formatu (prefiksy, sufiksy, flagi kontynuacji, złożenia, REP, MAP, KEY, TRY, ICONV i inne).
- **Reguły** (`src/core/rules/*.js`) napisano samodzielnie, na podstawie ogólnej wiedzy o gramatyce, ortografii i typografii poszczególnych języków (gramatyki normatywne i zasady pisowni), każdą jako funkcję w JavaScripcie lub własną tabelę.
- **Rozpoznawanie języka** (`src/core/langid.js`) wykorzystuje wykrywanie pisma oraz ręcznie przygotowane listy wyrazów funkcyjnych i charakterystycznych liter.
- **Podpowiedzi** (ważona odległość Damerau–Levenshteina, warianty ze znakami diakrytycznymi, REP, dzielenie wyrazów) to nasze własne algorytmy.
- **Dane ewaluacyjne** w `test/eval/` (poprawne korpusy, oznaczone zbiory błędów, fragmenty do rozpoznawania języka) zostały napisane przez sam projekt.

## Czego NIE zrobiono
- Żaden plik z repozytorium LanguageTool nie był otwierany, kopiowany ani tłumaczony.
- Nie odtworzono żadnych identyfikatorów reguł, sformułowań komunikatów ani zestawów przykładów z innych projektów.
- Nie użyto żadnych n-gramów ani modeli z LanguageTool lub innych korektorów.
- Porównanie w `docs/COMPARISON.md` opiera się wyłącznie na publicznych stronach produktów, dokumentacji i opisach w sklepach z rozszerzeniami.

## Słowniki to dane stron trzecich
Słowniki w `dict/` **nie** są częścią kodu clean-room i **nie** są objęte licencją Apache-2.0 projektu ERATA. Są to niezależne projekty Hunspell, dostarczane jako osobne pliki danych na własnych licencjach (GPL, LGPL, MPL, BSD, MIT i inne), a ERATA odczytuje je własnym parserem. `dict/LICENSES.md` podaje dla każdego pliku źródło, wersję, datę wydania źródłowego i licencję.

Trzy słowniki nie istniały jako gotowe projekty Hunspell i zostały **zbudowane przez ten projekt z wolnych źródeł**, z podaniem pochodzenia: krymskotatarski (formy wygenerowane wolnym analizatorem Apertium oraz wolne teksty), rusiński i romski (listy wyrazów z wolnych zasobów leksykalnych i wolnych tekstów). Każdy wpis pochodzi z cytowanego źródła; żadnych wyrazów nie wymyślono. Są to listy wyrazów o częściowym pokryciu, a skrypty budujące znajdują się w `tools/dict-extra/`.

## Tłumaczenia
Interfejs, README, strona prezentacyjna i niniejsze dokumenty istnieją w 27 językach. Poza ośmioma językami podstawowymi tłumaczenia są oryginalnymi tłumaczeniami maszynowymi własnych angielskich tekstów projektu i nie zostały jeszcze sprawdzone przez rodzimych użytkowników języka.

## Zasady dla współtwórców
1. Napisz regułę na podstawie własnej znajomości języka, a nie wzorując się na innym korektorze.
2. Dodaj testy: zdania, które reguła musi oznaczyć, oraz poprawne zdania, których oznaczyć nie może, w `test/`.
3. Jeśli korzystasz z gramatyki lub słownika normatywnego, podaj je w opisie commita.
4. Nowy słownik wymaga jasnej wolnej licencji i udokumentowanego źródła.
