# ERATA — Confidențialitate

[English](../../../PRIVACY.md) · **Română** · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versiune: 0.5.0 · Ultima actualizare: 28 noiembrie 2026

**Textul tău nu părăsește niciodată dispozitivul.** ERATA nu are server, cont, telemetrie sau analitice.

## Ce face extensia cu textul tău
- Toate verificările (ortografie, gramatică, punctuație, tipografie, detectarea limbii) rulează **local**, în interiorul extensiei.
- Dicționarele pentru toate limbile acceptate sunt fișiere livrate în interiorul extensiei. Ele sunt încărcate din pachetul extensiei la prima folosire a unei limbi; nu se descarcă nimic.
- Extensia nu cere **nicio permisiune de rețea**. Un audit al jurnalului de rețea în Chromium nu a înregistrat nicio cerere externă din partea extensiei.

## Singura excepție, opțională
- „Reformularea cu un model local” este **dezactivată implicit**. Dacă o activezi, o propoziție aleasă de tine poate fi trimisă către un endpoint de pe `localhost` / `127.0.0.1`, pe care îl configurezi chiar tu. Permisiunea este cerută doar când activezi funcția și nu este permisă nicio altă gazdă.

## Ce se stochează și unde
- Setările, dicționarul personal, regulile proprii și orice dicționare pe care le imporți sunt păstrate în `storage.local` al browserului și în IndexedDB, numai pe acest dispozitiv.
- Nimic nu este sincronizat cu vreun cont și nimic nu este partajat cu autorul.

## Câmpuri care nu sunt verificate niciodată
- Câmpurile de parolă, de e-mail și de card de plată, precum și orice câmp marcat cu `data-erata="off"`, sunt ignorate.
- Un câmp care a fost vreodată de tip `password` rămâne exclus, chiar și după folosirea unui comutator „arată parola”.

## Modificări între versiuni
- 0.5.0 (2026-11-28): dicționarele pentru toate cele 27 de limbi sunt incluse în pachet; sunt fișiere locale și nu adaugă nicio colectare de date.
- 0.4.0 (2026-11-27): audit al jurnalului de rețea; tratare mai strictă a câmpurilor de parolă.
- 0.3.0 (2026-11-18): nicio modificare în prelucrarea datelor.

## Contact
Întrebări și sesizări: https://github.com/chiuta/ERATA/issues
