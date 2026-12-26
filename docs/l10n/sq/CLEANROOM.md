# ERATA — Metodologjia clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · **Shqip** · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Versioni: 0.5.2 · Përditësuar së fundi: 26 dhjetor 2026

ERATA është shkruar nga e para. Ajo **nuk përmban dhe nuk rrjedh nga** kodi, rregullat (XML/Java), të dhënat apo tekstet e mesazheve të LanguageTool ose të ndonjë korrektori tjetër.

## Çfarë është bërë
- **Motori Hunspell** (`src/core/hunspell.js`) është implementimi ynë i formatit `.aff`/`.dic`, i shkruar sipas përshkrimit publik të formatit (parashtesa, prapashtesa, flamuj vazhdimi, kompozim fjalësh, REP, MAP, KEY, TRY, ICONV dhe të tjera).
- **Rregullat** (`src/core/rules/*.js`) janë shkruar në mënyrë origjinale, nga njohuritë e përgjithshme për gramatikën, drejtshkrimin dhe tipografinë e secilës gjuhë (gramatika dhe drejtshkrime normative), secila si funksion JavaScript ose si tabelë e jona.
- **Dallimi i gjuhës** (`src/core/langid.js`) përdor dallimin e shkrimit dhe lista të shkruara me dorë me fjalë funksionale dhe shkronja dalluese.
- **Sugjerimet** (largësia Damerau–Levenshtein me pesha, variante me shenja diakritike, REP, ndarje fjalësh) janë algoritmet tona.
- **Të dhënat e vlerësimit** nën `test/eval/` (korpuse të sakta, grupe gabimesh të etiketuara, fragmente për dallimin e gjuhës) janë shkruar nga vetë projekti.

## Çfarë NUK është bërë
- Asnjë skedar nga depoja e LanguageTool nuk është hapur, kopjuar apo përkthyer.
- Asnjë identifikues rregullash, formulim mesazhesh apo grup shembujsh i projekteve të tjera nuk është riprodhuar.
- Asnjë n-gram apo model nga LanguageTool ose nga korrektorë të tjerë nuk është përdorur.
- Krahasimi në `docs/COMPARISON.md` mbështetet vetëm në faqe publike produktesh, dokumentacion dhe faqe në dyqanet e shtesave.

## Fjalorët janë të dhëna të palëve të treta
Fjalorët në `dict/` **nuk** janë pjesë e kodit clean-room dhe **nuk** janë nën licencën Apache-2.0 të ERATA-s. Ata janë projekte të pavarura Hunspell, që shpërndahen si skedarë të veçantë të dhënash nën licencat e tyre (GPL, LGPL, MPL, BSD, MIT dhe të tjera), dhe ERATA i lexon me analizuesin e vet. `dict/LICENSES.md` rendit, për çdo skedar, burimin, versionin, datën e botimit origjinal dhe licencën.

Tre fjalorë nuk ekzistonin si projekte të gatshme Hunspell dhe janë **ndërtuar nga ky projekt prej burimesh të lira**, me atribuim: tatarishtja e Krimesë (forma të prodhuara me analizuesin e lirë Apertium, plus tekste të lira), rusinishtja dhe romishtja (lista fjalësh nga burime leksikore të lira dhe tekste të lira). Çdo zë vjen nga një burim i cituar; asnjë fjalë nuk është shpikur. Ato janë lista fjalësh me mbulim të pjesshëm, dhe skriptet e ndërtimit gjenden në `tools/dict-extra/`.

## Përkthimet
Ndërfaqja, README-ja, faqja e prezantimit dhe këto dokumente ekzistojnë në 27 gjuhë. Përveç tetë gjuhëve bazë, përkthimet janë përkthime origjinale me makinë të teksteve angleze të vetë projektit dhe nuk janë rishikuar ende nga folës amtarë.

## Rregulla për kontributet
1. Shkruajeni rregullin nga njohuritë tuaja për gjuhën, jo duke ndjekur një korrektor tjetër.
2. Shtoni teste: fjali që rregulli duhet t'i shënojë dhe fjali të sakta që nuk duhet t'i shënojë, në `test/`.
3. Nëse keni konsultuar një gramatikë ose një fjalor normativ, citojeni në mesazhin e commit-it.
4. Një fjalor i ri kërkon një licencë të lirë të qartë dhe një burim të dokumentuar.
