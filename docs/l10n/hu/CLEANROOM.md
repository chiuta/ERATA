# ERATA — „Clean-room” módszertan

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · **Magyar** · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Verzió: 0.5.1 · Utolsó frissítés: 2026. november 28.

Az ERATA a nulláról íródott. **Nem tartalmazza** a LanguageTool vagy bármely más helyesírás-ellenőrző kódját, szabályait (XML/Java), adatait vagy üzenetszövegeit, **és nem is ezekből származik**.

## Mi történt
- **A Hunspell-motor** (`src/core/hunspell.js`) az `.aff`/`.dic` formátum saját megvalósítása, amely a formátum nyilvános leírása alapján készült (prefixumok, szuffixumok, folytatási jelzők, szóösszetétel, REP, MAP, KEY, TRY, ICONV és egyebek).
- **A szabályok** (`src/core/rules/*.js`) eredeti munkák, az egyes nyelvek nyelvtanának, helyesírásának és tipográfiájának általános ismerete alapján (normatív nyelvtanok és helyesírási szabályzatok), mindegyik JavaScript-függvényként vagy saját táblázatként.
- **A nyelvfelismerés** (`src/core/langid.js`) írásrendszer-felismerést, valamint kézzel írt listákat használ a funkciószavakról és a jellegzetes betűkről.
- **A javaslatok** (súlyozott Damerau–Levenshtein-távolság, ékezetes változatok, REP, szavak szétválasztása) saját algoritmusok.
- **A kiértékelési adatokat** a `test/eval/` alatt (helyes korpuszok, címkézett hibakészletek, felismerési szövegrészletek) maga a projekt írta.

## Mi NEM történt
- A LanguageTool tárolójából egyetlen fájlt sem nyitottunk meg, másoltunk le vagy fordítottunk le.
- Más projektek szabályazonosítóit, üzenetmegfogalmazásait vagy példakészleteit nem vettük át.
- A LanguageTool vagy más helyesírás-ellenőrzők n-gramjait és modelljeit nem használtuk fel.
- A `docs/COMPARISON.md` összehasonlítása kizárólag nyilvános termékoldalakra, dokumentációra és áruházi adatlapokra támaszkodik.

## A szótárak harmadik féltől származó adatok
A `dict/` mappában lévő szótárak **nem** részei a „clean-room” kódnak, és **nem** tartoznak az ERATA Apache-2.0-licence alá. Ezek független Hunspell-projektek, amelyeket külön adatfájlként, a saját licencük alatt szállítunk (GPL, LGPL, MPL, BSD, MIT és mások), az ERATA pedig a saját elemzőjével olvassa be őket. A `dict/LICENSES.md` minden fájlhoz felsorolja a forrást, a verziót, az eredeti (upstream) kiadás dátumát és a licencet.

Három szótár nem létezett kész Hunspell-projektként, ezeket **ez a projekt állította össze szabad forrásokból**, a források megjelölésével: a krími tatár (a szabad Apertium elemzővel generált alakok és szabad szövegek), a ruszin és a romani (szabad lexikai erőforrásokból és szabad szövegekből származó szólisták). Minden bejegyzés hivatkozott forrásból származik; kitalált szavak nincsenek. Ezek részleges lefedettségű szólisták, az összeállító szkriptek pedig a `tools/dict-extra/` mappában találhatók.

## Fordítások
A felület, a README, a bemutatóoldal és ezek a dokumentumok 27 nyelven érhetők el. A nyolc alapnyelv kivételével a fordítások a projekt saját angol szövegeinek eredeti gépi fordításai, és anyanyelvi beszélők még nem ellenőrizték őket.

## A közreműködés szabályai
1. A szabályt a nyelvről való saját tudása alapján írja meg, ne egy másik helyesírás-ellenőrzőt követve.
2. Adjon hozzá teszteket a `test/` mappában: olyan mondatokat, amelyeket a szabálynak meg kell jelölnie, és olyan helyes mondatokat, amelyeket nem szabad megjelölnie.
3. Ha nyelvtant vagy normatív szótárt használt, hivatkozzon rá a commit üzenetében.
4. Új szótárhoz egyértelmű szabad licenc és dokumentált forrás szükséges.
