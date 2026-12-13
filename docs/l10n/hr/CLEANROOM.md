# ERATA — Metodologija clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · **Hrvatski** · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Verzija: 0.5.1 · Posljednje ažuriranje: 28. studenoga 2026.

ERATA je napisana ispočetka. **Ne sadrži i nije izvedena iz** koda, pravila (XML/Java), podataka ni tekstova poruka alata LanguageTool ili bilo kojeg drugog korektora.

## Što je učinjeno
- **Hunspell mehanizam** (`src/core/hunspell.js`) naša je vlastita implementacija formata `.aff`/`.dic`, napisana prema javnom opisu formata (prefiksi, sufiksi, nastavne zastavice, slaganje riječi, REP, MAP, KEY, TRY, ICONV i drugo).
- **Pravila** (`src/core/rules/*.js`) napisana su izvorno, na temelju općeg znanja o gramatici, pravopisu i tipografiji svakog jezika (normativne gramatike i pravopisi), svako kao JavaScript funkcija ili vlastita tablica.
- **Prepoznavanje jezika** (`src/core/langid.js`) koristi prepoznavanje pisma te ručno sastavljene popise gramatičkih riječi i karakterističnih slova.
- **Prijedlozi** (ponderirana Damerau–Levenshteinova udaljenost, dijakritičke inačice, REP, rastavljanje riječi) naši su vlastiti algoritmi.
- **Podatke za vrednovanje** u `test/eval/` (ispravni korpusi, označeni skupovi pogrešaka, ulomci za prepoznavanje jezika) napisao je sam projekt.

## Što NIJE učinjeno
- Nijedna datoteka iz repozitorija LanguageTool nije otvorena, kopirana ni prevedena.
- Nisu preuzeti identifikatori pravila, formulacije poruka ni skupovi primjera drugih projekata.
- Nisu korišteni n-grami ni modeli iz alata LanguageTool ili drugih korektora.
- Usporedba u `docs/COMPARISON.md` oslanja se isključivo na javne stranice proizvoda, dokumentaciju i opise u trgovinama proširenja.

## Rječnici su podaci trećih strana
Rječnici u `dict/` **nisu** dio clean-room koda i **nisu** pod licencijom Apache-2.0 projekta ERATA. To su neovisni Hunspell projekti, isporučeni kao zasebne podatkovne datoteke pod vlastitim licencijama (GPL, LGPL, MPL, BSD, MIT i druge), a ERATA ih čita vlastitim parserom. `dict/LICENSES.md` za svaku datoteku navodi izvor, verziju, datum izvornog izdanja i licenciju.

Tri rječnika nisu postojala kao gotovi Hunspell projekti te ih je **ovaj projekt izradio iz slobodnih izvora**, uz navođenje podrijetla: krimskotatarski (oblici generirani slobodnim analizatorom Apertium i slobodni tekstovi), rusinski i romski (popisi riječi iz slobodnih leksičkih resursa i slobodnih tekstova). Svaka natuknica potječe iz navedenog izvora; nijedna riječ nije izmišljena. Riječ je o popisima riječi s djelomičnom pokrivenošću, a skripte za izradu nalaze se u `tools/dict-extra/`.

## Prijevodi
Sučelje, README, prezentacijska stranica i ovi dokumenti postoje na 27 jezika. Osim za osam temeljnih jezika, prijevodi su izvorni strojni prijevodi vlastitih engleskih tekstova projekta i još ih nisu pregledali izvorni govornici.

## Pravila za doprinose
1. Pravilo napišite na temelju vlastitog poznavanja jezika, a ne slijedeći neki drugi korektor.
2. Dodajte testove: rečenice koje pravilo mora označiti i ispravne rečenice koje ne smije označiti, u `test/`.
3. Ako ste se služili gramatikom ili normativnim rječnikom, navedite ih u poruci commita.
4. Novi rječnik mora imati jasnu slobodnu licenciju i dokumentiran izvor.
