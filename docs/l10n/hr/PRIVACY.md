# ERATA — Privatnost

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · **Hrvatski** · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Verzija: 0.5.0 · Posljednje ažuriranje: 28. studenoga 2026.

**Vaš tekst nikada ne napušta vaš uređaj.** ERATA nema poslužitelj, račun, telemetriju ni analitiku.

## Što proširenje radi s vašim tekstom
- Sva se provjera (pravopis, gramatika, interpunkcija, tipografija, prepoznavanje jezika) odvija **lokalno**, unutar proširenja.
- Rječnici svih podržanih jezika datoteke su isporučene unutar proširenja. Učitavaju se iz paketa proširenja pri prvoj upotrebi jezika; ništa se ne preuzima.
- Proširenje ne traži **nikakvo mrežno dopuštenje**. Revizija mrežnog zapisnika u pregledniku Chromium nije zabilježila nijedan vanjski zahtjev proširenja.

## Jedina neobavezna iznimka
- Funkcija „Preoblikuj lokalnim modelom” **isključena je prema zadanim postavkama**. Ako je uključite, rečenica koju odaberete može se poslati na krajnju točku na `localhost` / `127.0.0.1` koju sami konfigurirate. Dopuštenje se traži tek kada uključite tu funkciju i nijedan drugi host nije dopušten.

## Što se pohranjuje i gdje
- Postavke, vaš osobni rječnik, vaša vlastita pravila i svi rječnici koje uvezete čuvaju se u `storage.local` preglednika i u IndexedDB, samo na ovom uređaju.
- Ništa se ne sinkronizira s računom i ništa se ne dijeli s autorom.

## Polja koja se nikada ne provjeravaju
- Polja za zaporku, e-poštu i platnu karticu te svako polje označeno s `data-erata="off"` zanemaruju se.
- Polje koje je ikada bilo vrste `password` ostaje isključeno iz provjere, čak i nakon prebacivanja opcije „prikaži zaporku”.

## Promjene među verzijama
- 0.5.0 (2026-11-28): rječnici za svih 27 jezika uključeni su u paket; to su lokalne datoteke i ne donose nikakvo prikupljanje podataka.
- 0.4.0 (2026-11-27): revizija mrežnog zapisnika; strože postupanje s poljima za zaporku.
- 0.3.0 (2026-11-18): bez promjena u postupanju s podacima.

## Kontakt
Pitanja i prijave: https://github.com/chiuta/ERATA/issues
