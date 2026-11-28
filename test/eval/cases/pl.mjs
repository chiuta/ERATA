// OZNACZONY zestaw oceniający dla reguł polskich — napisany przez autora reguł (NIE jest niezależny).
// bad:  [tekst, at, poprawione, nth?]  — `at` = błędny fragment (n-te wystąpienie), `poprawione` = poprawione zdanie.
export default {
  lang: 'pl',
  nth1: true, // al patrulea element al cazurilor «greșite» numără aparițiile de la 1 (convenția testelor rules-pl.test.mjs)
  rules: {
    PL_PISOWNIA_ROZDZIELNA: {
      bad: [
        ['Napewno przyjdę jutro.', 'Napewno', 'Na pewno przyjdę jutro.'],
        ['Narazie nic nie wiadomo.', 'Narazie', 'Na razie nic nie wiadomo.'],
        ['On wogóle mnie nie słucha.', 'wogóle', 'On w ogóle mnie nie słucha.'],
        ['To jest poprostu niemożliwe.', 'poprostu', 'To jest po prostu niemożliwe.'],
        ['Na codzień pracuję w biurze.', 'Na codzień', 'Na co dzień pracuję w biurze.'],
        ['Wrócił spowrotem po godzinie.', 'spowrotem', 'Wrócił z powrotem po godzinie.'],
        ['Po za tym nie mam czasu.', 'Po za tym', 'Poza tym nie mam czasu.'],
      ],
      good: [
        'Na pewno przyjdę jutro.',
        'Na razie nic nie wiadomo.',
        'On w ogóle mnie nie słucha.',
        'Niema dziewczynka porozumiewała się gestami.',
        'Codzienny spacer dobrze mi robi, bo chodzę co dzień.',
      ],
    },
    PL_PISOWNIA_LACZNA: {
      bad: [
        ['Wyjął pudełko z pod łóżka.', 'z pod', 'Wyjął pudełko spod łóżka.'],
        ['To zdjęcie z przed wojny.', 'z przed', 'To zdjęcie sprzed wojny.'],
        ['Wrócili z nad morza opaleni.', 'z nad', 'Wrócili znad morza opaleni.'],
        ['Mieszka na przeciwko szkoły.', 'na przeciwko', 'Mieszka naprzeciwko szkoły.'],
        ['Stał w śród tłumu.', 'w śród', 'Stał wśród tłumu.'],
      ],
      good: [
        'Wyjął pudełko spod łóżka.',
        'To zdjęcie sprzed wojny.',
        'Wrócili znad morza opaleni.',
        'Samolot leciał nad morzem, a potem z powrotem.',
        'Wyszedł z podwórka przed południem.',
        'Zakończył pracę z nad wyraz dobrym skutkiem.',
      ],
    },
    PL_ORTOGRAFIA: {
      bad: [
        ['Muszę wziąść parasol.', 'wziąść', 'Muszę wziąć parasol.'],
        ['Proszę włanczać światło wieczorem.', 'włanczać', 'Proszę włączać światło wieczorem.'],
        ['To był przekonywujący argument.', 'przekonywujący', 'To był przekonujący argument.'],
        ['To pojedyńczy przypadek.', 'pojedyńczy', 'To pojedynczy przypadek.'],
        ['Kupiłem orginalny obraz.', 'orginalny', 'Kupiłem oryginalny obraz.'],
      ],
      good: [
        'Muszę wziąć parasol.',
        'Proszę włączać światło wieczorem.',
        'To był przekonujący argument.',
        'To pojedynczy przypadek, a obraz jest oryginalny.',
      ],
    },
    PL_GRAMATYKA: {
      bad: [
        ['Wczoraj poszłem do kina.', 'poszłem', 'Wczoraj poszedłem do kina.'],
        ['Kiedy weszłem, wszyscy zamilkli.', 'weszłem', 'Kiedy wszedłem, wszyscy zamilkli.'],
        ['W każdym bądź razie spróbuję.', 'W każdym bądź razie', 'W każdym razie spróbuję.'],
        ['Czekałem półtorej roku.', 'półtorej roku', 'Czekałem półtora roku.'],
        ['To jest bardziej lepsze rozwiązanie.', 'bardziej lepsze', 'To jest lepsze rozwiązanie.'],
        ['Zamknij te okno.', 'te okno', 'Zamknij to okno.'],
      ],
      good: [
        'Wczoraj poszedłem do kina.',
        'Wczoraj poszłam do kina.',
        'W każdym razie spróbuję.',
        'Czekałem półtora roku i półtorej godziny.',
        'Zamknij te okna i to okno.',
      ],
    },
    PL_PRZECINEK_ZE: {
      bad: [
        ['Wiem że masz rację.', 'Wiem że', 'Wiem, że masz rację.'],
        ['Powiedział że przyjdzie jutro.', 'Powiedział że', 'Powiedział, że przyjdzie jutro.'],
        ['Okazało się że to pomyłka.', 'się że', 'Okazało się, że to pomyłka.'],
        ['Mam nadzieję że zdążymy.', 'nadzieję że', 'Mam nadzieję, że zdążymy.'],
      ],
      good: [
        'Wiem, że masz rację.',
        'Przyjdę, chyba że będzie padać.',
        'Poszedł na spacer, mimo że padało.',
        'Zgadzam się, z tym że termin trzeba przesunąć.',
        'Powiedział, że przyjdzie i że przyniesie książkę.',
      ],
    },
    PL_PRZECINEK_PONIEWAZ: {
      bad: [
        ['Nie przyszedł ponieważ był chory.', 'przyszedł ponieważ', 'Nie przyszedł, ponieważ był chory.'],
        ['Zostaliśmy w domu gdyż padało.', 'domu gdyż', 'Zostaliśmy w domu, gdyż padało.'],
        ['Śmieje się ponieważ jest szczęśliwa.', 'się ponieważ', 'Śmieje się, ponieważ jest szczęśliwa.'],
      ],
      good: [
        'Nie przyszedł, ponieważ był chory.',
        'Ponieważ padało, zostaliśmy w domu.',
        'Został w domu, głównie ponieważ padało.',
        'Wyszedł wcześnie, a ponieważ się spieszył, nie zdążył się pożegnać.',
      ],
    },
    PL_MIESIACE_DNI: {
      bad: [
        ['Urodził się 5 Stycznia 1990 roku.', 'Stycznia', 'Urodził się 5 stycznia 1990 roku.'],
        ['Spotkamy się w Poniedziałek rano.', 'Poniedziałek', 'Spotkamy się w poniedziałek rano.'],
        ['Umowę podpisano 12 Października 2023 r.', 'Października', 'Umowę podpisano 12 października 2023 r.'],
        ['Przyjadę we Wtorek wieczorem.', 'Wtorek', 'Przyjadę we wtorek wieczorem.'],
      ],
      good: [
        'Urodził się 5 stycznia 1990 roku.',
        'Mieszkam przy ulicy 3 Maja 12.',
        'Obchodzimy Święto 1 Maja.',
        'W Niedzielę Palmową poszliśmy do kościoła.',
        'Pan Marzec i pani Sobota przyjdą w piątek.',
      ],
    },
    PL_ZAKRES_LAT: {
      bad: [
        ['W latach 1939-1945 uczelnie były zamknięte.', '1939-1945', 'W latach 1939–1945 uczelnie były zamknięte.'],
        ['Fryderyk Chopin (1810-1849) urodził się w Żelazowej Woli.', '1810-1849', 'Fryderyk Chopin (1810–1849) urodził się w Żelazowej Woli.'],
        ['W roku szkolnym 2023-2024 przybyło uczniów.', '2023-2024', 'W roku szkolnym 2023–2024 przybyło uczniów.'],
      ],
      good: [
        'W latach 1939–1945 uczelnie były zamknięte.',
        'Datę zapisz w formacie 2024-01-05.',
        'Plik nazywa się raport-2023-2024.',
        'Zadzwoń pod numer 2024-1999.',
      ],
    },
    PL_CUDZYSLOW: {
      bad: [
        ['Powiedział: "Przyjdę jutro".', '"Przyjdę jutro"', 'Powiedział: „Przyjdę jutro”.'],
        ['Czytaliśmy "Lalkę" Bolesława Prusa.', '"Lalkę"', 'Czytaliśmy „Lalkę” Bolesława Prusa.'],
        ['"Nie wiem" – odpowiedział cicho.', '"Nie wiem"', '„Nie wiem” – odpowiedział cicho.'],
      ],
      good: [
        'Powiedział: „Przyjdę jutro”.',
        'Czytaliśmy „Lalkę” Bolesława Prusa.',
        'Monitor ma przekątną 24" i waży niewiele.',
      ],
    },
    PL_PLEONAZM: {
      bad: [
        ['W tym okresie czasu dużo podróżowałem.', 'okresie czasu', 'W tym okresie dużo podróżowałem.'],
        ['Musimy cofnąć się do tyłu o dwa kroki.', 'cofnąć się do tyłu', 'Musimy cofnąć się o dwa kroki.'],
        ['W dniu dzisiejszym urząd jest nieczynny.', 'W dniu dzisiejszym', 'Dzisiaj urząd jest nieczynny.'],
        ['To najbardziej optymalne rozwiązanie.', 'najbardziej optymalne', 'To optymalne rozwiązanie.'],
        ['Urlop mam w miesiącu lipcu.', 'w miesiącu lipcu', 'Urlop mam w lipcu.'],
      ],
      good: [
        'W tym okresie dużo podróżowałem.',
        'Musimy cofnąć się o dwa kroki.',
        'Dzisiaj urząd jest nieczynny.',
        'To optymalne rozwiązanie, a urlop mam w lipcu.',
      ],
    },
    PL_SKROTY: {
      bad: [
        ['Kupił jabłka, gruszki, śliwki itd, a potem wrócił.', 'itd', 'Kupił jabłka, gruszki, śliwki itd., a potem wrócił.'],
        ['Lubimy owoce, np jabłka.', 'np', 'Lubimy owoce, np. jabłka.'],
        ['Zrobiono to wg. instrukcji.', 'wg.', 'Zrobiono to wg instrukcji.'],
        ['To jest tzw ekspert od wszystkiego.', 'tzw', 'To jest tzw. ekspert od wszystkiego.'],
      ],
      good: [
        'Kupił jabłka, gruszki, śliwki itd., a potem wrócił.',
        'Lubimy owoce, np. jabłka.',
        'Zrobiono to wg instrukcji.',
        'Strona ma adres example.pl i działa.',
      ],
    },
  },
  text: 'Wczoraj wieczorem wróciłem do domu późno, ponieważ pociąg miał prawie godzinę opóźnienia. Na dworcu nie było prawie nikogo, a wiatr wiał bardzo mocno. Sąsiadka powiedziała mi, że jutro będzie jeszcze zimniej, więc przygotowałem zimowy płaszcz. Szanowna Pani, dziękujemy za zamówienie złożone 5 stycznia 2024 roku. Towar wyślemy w poniedziałek, a przesyłka powinna dotrzeć najpóźniej w środę. Gdybyśmy mieli więcej czasu, chętnie zaproponowalibyśmy również odbiór osobisty. „Pójdziesz ze mną do kina?” – zapytał Piotr. Odpowiedziałam, że wieczorem przyjdzie do mnie babcia, ale że w sobotę mam wolne. W latach 1939–1945 szkoła była zamknięta, później mieściła się w niej biblioteka. Według badań ludzie czytają mniej, zwłaszcza że dużo czasu spędzają przed ekranami. Na pewno warto spróbować, mimo że na razie nie widać efektów. W ogóle nie wiem, czy to to samo miejsce, które oglądaliśmy przed rokiem. Kupiliśmy jabłka, gruszki, śliwki itd., a potem po prostu wróciliśmy pieszo. Mieszkam przy ulicy 3 Maja, niedaleko parku. Okazało się, że świat zmienia się szybciej, niż myślimy, np. w technice.',
};
