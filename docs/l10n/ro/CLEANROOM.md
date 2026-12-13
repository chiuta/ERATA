# ERATA — Metodologia clean-room

[English](../../../CLEANROOM.md) · **Română** · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Versiune: 0.5.1 · Ultima actualizare: 28 noiembrie 2026

ERATA este scris de la zero. **Nu conține și nu derivă din** codul, regulile (XML/Java), datele sau textele de mesaje ale LanguageTool ori ale vreunui alt corector.

## Ce s-a făcut
- **Motorul Hunspell** (`src/core/hunspell.js`) este o implementare proprie a formatului `.aff`/`.dic`, scrisă pornind de la descrierea publică a formatului (prefixe, sufixe, indicatori de continuare, compunere, REP, MAP, KEY, TRY, ICONV și altele).
- **Regulile** (`src/core/rules/*.js`) au fost scrise original, pe baza cunoștințelor generale despre gramatica, ortografia și tipografia fiecărei limbi (gramatici și ortografii normative), fiecare ca funcție JavaScript sau ca tabel propriu.
- **Detectarea limbii** (`src/core/langid.js`) folosește detectarea sistemului de scriere și liste scrise manual de cuvinte funcționale și de litere distinctive.
- **Sugestiile** (distanță Damerau–Levenshtein ponderată, variante cu diacritice, REP, despărțirea cuvintelor) sunt algoritmi proprii.
- **Datele de evaluare** din `test/eval/` (corpusuri corecte, seturi de erori etichetate, fragmente pentru detectare) au fost scrise chiar de proiect.

## Ce NU s-a făcut
- Niciun fișier din depozitul LanguageTool nu a fost deschis, copiat sau tradus.
- Nu au fost reproduse identificatori de reguli, formulări de mesaje sau seturi de exemple ale altor proiecte.
- Nu au fost folosite n-grame sau modele din LanguageTool ori din alte corectoare.
- Comparația din `docs/COMPARISON.md` se bazează numai pe pagini publice de produs, pe documentație și pe fișele din magazinele de extensii.

## Dicționarele sunt date ale unor terți
Dicționarele din `dict/` **nu** fac parte din codul clean-room și **nu** se află sub licența Apache-2.0 a ERATA. Sunt proiecte Hunspell independente, livrate ca fișiere de date separate, sub propriile licențe (GPL, LGPL, MPL, BSD, MIT și altele), iar ERATA le citește cu propriul parser. `dict/LICENSES.md` enumeră, pentru fiecare fișier, sursa, versiunea, data din amonte și licența.

Trei dicționare nu existau ca proiecte Hunspell gata făcute și au fost **construite de acest proiect din surse libere**, cu atribuire: tătara crimeeană (forme generate cu analizorul liber Apertium, plus texte libere), ruteana și romani (liste de cuvinte din resurse lexicale libere și din texte libere). Fiecare intrare provine dintr-o sursă citată; niciun cuvânt nu a fost inventat. Sunt liste de cuvinte cu acoperire parțială, iar scripturile de construire se află în `tools/dict-extra/`.

## Traduceri
Interfața, fișierul README, pagina de prezentare și aceste documente există în 27 de limbi. Cu excepția celor opt limbi de bază, traducerile sunt traduceri automate originale ale textelor englezești ale proiectului și nu au fost încă revizuite de vorbitori nativi.

## Reguli pentru contribuții
1. Scrie regula din propriile cunoștințe despre limbă, nu urmând un alt corector.
2. Adaugă teste: propoziții pe care regula trebuie să le semnaleze și propoziții corecte pe care nu trebuie să le semnaleze, în `test/`.
3. Dacă ai consultat o gramatică sau un dicționar normativ, citează-le în mesajul de commit.
4. Un dicționar nou are nevoie de o licență liberă clară și de o sursă documentată.
