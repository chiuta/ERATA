# ERATA — Metodaro clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · **Esperanto** · [Latina](../la/CLEANROOM.md)

Versio: 0.5.1 · Laste ĝisdatigita: la 28-an de novembro 2026

ERATA estas verkita de nulo. Ĝi **nek enhavas, nek devenas de** la kodo, la reguloj (XML/Java), la datumoj aŭ la mesaĝtekstoj de LanguageTool aŭ de iu ajn alia korektilo.

## Kio estis farita
- **La Hunspell-motoro** (`src/core/hunspell.js`) estas nia propra realigo de la formato `.aff`/`.dic`, verkita laŭ la publika priskribo de la formato (prefiksoj, sufiksoj, daŭrigaj flagoj, vortkunmetado, REP, MAP, KEY, TRY, ICONV kaj aliaj).
- **La reguloj** (`src/core/rules/*.js`) estis verkitaj originale, el ĝenerala scio pri la gramatiko, ortografio kaj tipografio de ĉiu lingvo (normigaj gramatikoj kaj ortografioj), ĉiu kiel JavaScript-funkcio aŭ kiel propra tabelo.
- **La lingvodetekto** (`src/core/langid.js`) uzas detekton de skribsistemo kaj mane verkitajn listojn de funkciaj vortoj kaj distingaj literoj.
- **La sugestoj** (pezigita distanco de Damerau–Levenshtein, variantoj kun diakritaj signoj, REP, disigo de vortoj) estas niaj propraj algoritmoj.
- **La taksaj datumoj** sub `test/eval/` (ĝustaj tekstaroj, etikeditaj eraraj aroj, fragmentoj por detekto) estis verkitaj de la projekto mem.

## Kio NE estis farita
- Neniu dosiero el la deponejo de LanguageTool estis malfermita, kopiita aŭ tradukita.
- Neniuj regulidentigiloj, mesaĝformuloj aŭ ekzemplaroj de aliaj projektoj estis reproduktitaj.
- Neniuj n-gramoj aŭ modeloj de LanguageTool aŭ de aliaj korektiloj estis uzitaj.
- La komparo en `docs/COMPARISON.md` baziĝas nur sur publikaj produktopaĝoj, dokumentaro kaj paĝoj en aplikaĵaj vendejoj.

## La vortaroj estas datumoj de triaj partioj
La vortaroj en `dict/` **ne** estas parto de la clean-room-kodo kaj **ne** estas sub la Apache-2.0-permesilo de ERATA. Ili estas sendependaj Hunspell-projektoj, liverataj kiel apartaj datumdosieroj sub siaj propraj permesiloj (GPL, LGPL, MPL, BSD, MIT kaj aliaj), kaj ERATA legas ilin per sia propra analizilo. `dict/LICENSES.md` listigas, por ĉiu dosiero, la fonton, la version, la daton de la origina eldono kaj la permesilon.

Tri vortaroj ne ekzistis kiel pretaj Hunspell-projektoj kaj estis **konstruitaj de ĉi tiu projekto el liberaj fontoj**, kun atribuo: la krime-tatara (formoj generitaj per la libera analizilo Apertium plus liberaj tekstoj), la rusina kaj la romaa (vortlistoj el liberaj leksikaj rimedoj kaj liberaj tekstoj). Ĉiu enigo venas el citita fonto; neniuj vortoj estis elpensitaj. Ili estas vortlistoj kun parta kovro, kaj la konstruaj skriptoj troviĝas en `tools/dict-extra/`.

## Tradukoj
La interfaco, la README, la prezentopaĝo kaj ĉi tiuj dokumentoj ekzistas en 27 lingvoj. Krom la ok kernaj lingvoj, la tradukoj estas originalaj maŝintradukoj de la propraj anglaj tekstoj de la projekto kaj ankoraŭ ne estis reviziitaj de denaskaj parolantoj.

## Reguloj por kontribuoj
1. Verku la regulon el via propra scio pri la lingvo, ne sekvante alian korektilon.
2. Aldonu testojn: frazojn, kiujn la regulo devas marki, kaj ĝustajn frazojn, kiujn ĝi ne devas marki, en `test/`.
3. Se vi konsultis gramatikon aŭ normigan vortaron, citu ĝin en la mesaĝo de la enmeto (commit).
4. Nova vortaro bezonas klaran liberan permesilon kaj dokumentitan fonton.
