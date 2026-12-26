# ERATA — Privatnost

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · **Hrvatski** · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Verzija: 0.5.2 · Posljednje ažuriranje: 26. prosinca 2026.

**Vaš tekst nikada ne napušta vaš uređaj.** ERATA nema poslužitelj, račun, telemetriju ni analitiku.

## Što proširenje radi s vašim tekstom
- Sva se provjera (pravopis, gramatika, interpunkcija, tipografija, prepoznavanje jezika) odvija **lokalno**, unutar proširenja. Tekst polja u koje pišete čita se na stranicama na kojima se proširenje izvršava i predaje se samo vlastitoj pozadinskoj skripti proširenja putem razmjene poruka proširenja u pregledniku; nikada se ne šalje mrežom.
- Rječnici svih podržanih jezika datoteke su isporučene unutar proširenja. Učitavaju se iz paketa proširenja pri prvoj upotrebi jezika; ništa se ne preuzima.
- Proširenje pri instalaciji **ne traži nikakvu mrežnu dozvolu ni dozvolu za poslužitelj**; jedina dozvola koja može koristiti mrežu je neobavezna, samo za localhost, opisana u nastavku. Njegove su stranice zaključane politikom sigurnosti sadržaja koja ne dopušta udaljene skripte, okvire ni podatke, osim popisa verzija s `api.github.com` (vidi dolje). Automatizirana revizija mrežnog dnevnika u Chromiumu nije zabilježila nijedan vanjski zahtjev proširenja, a izgradnja ne uspijeva ako kod sadrži bilo koji drugi mrežni poziv, eval ili umetanje HTML-a.
- Dopuštenja: `storage` i `activeTab`, plus skripta sadržaja na svakoj stranici i okviru (`<all_urls>`); preglednici to opisuju kao pristup vašim podacima na svim web-stranicama. Skripta reagira samo na tekstualna polja koja se mogu uređivati i njihov tekst prosljeđuje vlastitom pozadinskom procesu proširenja, nikada web-stranici ni udaljenom poslužitelju (vidi iznimku u nastavku).

## Jedina neobavezna iznimka
- Funkcija „Preoblikuj lokalnim modelom” **isključena je prema zadanim postavkama**. Ako je uključite, rečenica koju odaberete može se poslati na krajnju točku na `localhost` / `127.0.0.1` koju sami konfigurirate. Dopuštenje se traži tek kada uključite tu funkciju i nijedan drugi host nije dopušten: prihvaćaju se samo obične http adrese na `localhost` / `127.0.0.1`, bez vjerodajnica u adresi, a preusmjeravanje na bilo koju drugu adresu se odbija.

## Provjera verzije koju pokrećete vi
- Skočni prozor ima gumb „Provjeri novu verziju”. Samo kad ga pritisnete, proširenje od `api.github.com` traži javni popis izdanja ERATA-e (ili oznaka, ako izdanja nema). GitHub tada vidi vašu IP adresu i uobičajena zaglavlja zahtjeva vašeg preglednika; ne šalju se tekst, postavke, rječnici ni kolačići, ništa se ne preuzima niti instalira, a odgovor se ne pohranjuje.

## Što se pohranjuje i gdje
- Postavke, vaš osobni rječnik, vaša vlastita pravila i svi rječnici koje uvezete čuvaju se u `storage.local` preglednika i u IndexedDB, samo na ovom uređaju.
- Ništa se ne sinkronizira s računom i ništa se ne dijeli s autorom.

## Polja koja se nikada ne provjeravaju
- Polja za zaporku, e-poštu, platnu karticu, jednokratni kôd, adresu i slična polja identiteta (prepoznata po vrsti, naznakama automatskog popunjavanja i nazivima od cijelih riječi) te svako polje označeno s `data-erata="off"` ignoriraju se.
- Polje koje je ikada bilo vrste `password` ostaje isključeno iz provjere, čak i nakon prebacivanja opcije „prikaži zaporku”.

## Promjene među verzijama
- 0.5.2 (2026-12-26): gumb „Provjeri novu verziju” u skočnom prozoru; kontaktira `api.github.com` samo kad ga pritisnete.
- 0.5.0 (2026-11-28): rječnici za svih 27 jezika uključeni su u paket; to su lokalne datoteke i ne donose nikakvo prikupljanje podataka.
- 0.4.0 (2026-11-27): revizija mrežnog zapisnika; strože postupanje s poljima za zaporku.
- 0.3.0 (2026-11-18): bez promjena u postupanju s podacima.

## Kontakt
Pitanja i prijave: https://github.com/chiuta/ERATA/issues
