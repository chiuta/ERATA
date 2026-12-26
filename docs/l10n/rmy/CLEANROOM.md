# ERATA — Metodologia clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · **Romani** · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Versia: 0.5.2 · Agorutni aktualizacia: 26 dekemvri 2026

ERATA si skrisardi katar o zero. Voj **či inkerel andre thaj naj derivisardi katar** o kod, e reguli (XML/Java), e date vaj e tekstura le mesažengo katar LanguageTool vaj katar aver korektor.

## So sas kerdo
- **O motor Hunspell** (`src/core/hunspell.js`) si amari implementacia vaš o formato `.aff`/`.dic`, skrisardi pala e publiko deskripcia le formatoski (prefiksura, sufiksura, flagura vaš kontinuacia, kompozicia lavengi, REP, MAP, KEY, TRY, ICONV thaj aver).
- **E reguli** (`src/core/rules/*.js`) sas skrisarde originalo, katar o generalo džanglipe pala e gramatika, e ortografia thaj e tipografia sakone čhibjaki (normative gramatike thaj ortografii), sako jekh sar jekh funkcia JavaScript vaj jekh amari tabela.
- **E detekcia vaš e čhib** (`src/core/langid.js`) utilizisarel detekcia vaš o skripto thaj liste skrisarde vastesa, funkcionale lavenca thaj distinktive literenca.
- **E sugestii** (distanca Damerau–Levenshtein ponderime, variante diakritikenca, REP, ulavipe lavengo) si amare algoritmura.
- **E date vaš evaluacia** tela `test/eval/` (korekte korpusura, seturi greshalenca etiketime, fragmentura vaš detekcia) sas skrisarde katar o projekto korkoro.

## So ČI sas kerdo
- Nisavo fajlo katar o repozitorio LanguageTool či sas putardo, kopiime vaj boldo.
- Nisave identifikatorura regulengo, formulări mesažengo vaj seturi exemplengo katar aver projektura či sas reproducime.
- Nisave n-gramura vaj modelura katar LanguageTool vaj aver korektora či sas utilizime.
- E komparacia andar `docs/COMPARISON.md` bazol numaj pe publike pagini le produktongo, dokumentacia thaj pagini andar e magazinura.

## E lavustika si date katar trite riga
E lavustika andar `dict/` **naj** kotor katar o kod clean-room thaj **naj** tel e licenca Apache-2.0 la ERATA-ki. Von si independente projektura Hunspell, dine sar separate fajlura datengo tel penge licence (GPL, LGPL, MPL, BSD, MIT thaj aver), thaj ERATA ginavel len peske parseresa. `dict/LICENSES.md` sikavel, vaš sako fajlo, e sursa, e versia, e data upstream thaj e licenca.

Trin lavustika či sas sar gata projektura Hunspell thaj sas **kerde katar kado projekto andar slobode surse**, atribuciasa: e krimeaki tatarikani čhib (forme generime le slobodone analizatorosa Apertium thaj slobode tekstura), e rusinikani thaj e romani čhib (liste lavenca andar slobode leksikale resursura thaj slobode tekstura). Sako lav avel katar jekh citime sursa; nisave lava či sas inventime. Von si liste lavenca parcialone akoperimosa, thaj e skriptura vaš o build si ande `tools/dict-extra/`.

## Boldimata
O interfejs, o README, e pagina vaš prezentacia thaj kadala dokumentura si ande 27 čhiba. Avri katar e oxto fundamentale čhiba, e boldimata si originale mašinake boldimata katar e anglikane tekstura le projektoske thaj dži akana či sas revizuime katar native vakărne.

## Reguli vaš kontribucii
1. Skrisaren e regula katar tumaro džanglipe pala e čhib, na sar te džan pala aver korektor.
2. Thoven testura: fraze so e regula trebul te semnol thaj korekte fraze so voj či trebul te semnol, ande `test/`.
3. Te dikhlen ande jekh gramatika vaj ande jekh normativo lavustik, citisaren les ando mesažo le commit-osko.
4. Jekh nevo lavustik trebul les jekh klaro slobodo licenca thaj jekh dokumentime sursa.
