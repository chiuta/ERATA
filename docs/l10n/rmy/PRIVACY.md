# ERATA — Konfidencialitate

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · **Romani** · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versia: 0.5.2 · Agorutni aktualizacia: 26 dekemvri 2026

**Tumaro tekst ni kana džal avri katar tumaro aparato.** ERATA naj la server, naj la konto, naj la telemetria thaj naj la analitika.

## So kerel e extensia tumare tekstosa
- Sa e kontrola (ortografia, gramatika, punktuacia, tipografia, detekcia vaš e čhib) kerel buti **lokalo**, andre ande extensia. O lil le udharipnasko kai ghinjare pisinen jal sikavdo pe e pajinen kaj kerel buti e extensia, thaj del-pe numa le extensiako piro skripto ando pale kroz e mesajija le extensienge ando browseri; ni jekhvar na bičhalola ando mreža.
- E lavustika vaš sa e čhiba so si ažutime si fajlura so aven andre ande extensia. Von si ladavde katar o paketo la extensiako kana jekh čhib si utilizime e angluni data; khanči či descarkisarel pes.
- E extensia **na manglol khanči mreža vaj hosto lav** kana instalirinol; i jekh lav save šaj te lel i mreža si i opcionalno, numa vaš localhost, sar dikhlja tele. Lakere pajini si phandade e politikasa e siguranca le sadržajiske save na ačhol dur skripta, okviri vaj datumi, avri i lista le versiengi katar `api.github.com` (dikh tele). Jekh automatsko audito le mrežako žurnali ando Chromium na zapisisarda khanči avrutni mangipen katar i extensia, thaj o build perel te si ando kodo vareso aver mrežako vičipen, eval vaj HTML ankalipen.
- Permisii: `storage` thaj `activeTab`, ekhetane jekh script le kontentosko pe sako pagina thaj frame (`<all_urls>`); o browserija phenen kaj kava si pristupo ko tumare podatka pe sa e websajtura. O script kerel buti numaj pe e kimpa e tekstoskere save šaj te kerel pes editisaren thaj del lengo tekst ko korkoro pozadinsko proceso le extensiaqo, ni kana ko websajt vaj ko dur server (dikh i iznimka tele).

## E jekhori opcionalo excepcia
- „Rescrierea jekhe lokalone modelosa” si **dezaktivisardi implicit**. Te aktivisaren la, jekh fraza so tume alosaren šaj avel bičhaldi ko jekh endpoint pe `localhost` / `127.0.0.1` so tume korkore konfigurisaren. E permisia si mangli numaj kana aktivisaren e funkcia, thaj nisavo aver host naj mukhlo: primisarde si numa sasto http adresi pe `localhost` / `127.0.0.1`, bi pačivalipen ande adresa, thaj sako preusmerenje kije aver adresa si odbijime.

## E kontrola vaš versija so tumen startuin
- Ando popup si jekh butono „Rode nevi versija”. Numa kana apasaren les, e extensia manglel katar `api.github.com` i publikani lista le versiengi le ERATA (vaj le tagurenge, te nane versie). Atunči GitHub dikhel tumari IP adresa thaj e obične headerur katar tumaro browser; ni bičhalen pes tekst, setari, lavustika vaj cookie, khanči ni fulel thaj ni instalisardol, thaj o anglal na garadol.

## So si garavdo, thaj kaj
- E setari, tumaro personalo lavustik, tumare reguli thaj sa e lavustika so tume importisaren si inkerde ando `storage.local` le browseresko thaj ando IndexedDB, numaj pe kado aparato.
- Khanči naj sinkronizime jekhe kontosa thaj khanči naj ulavdo le autoresa.

## Kimpura so ni kana naj kontrolisarde
- E poljura vaš parola, e-mail, platnone karta, jekhvarutno kodo, adresa thaj avera sarkeres poljura vaš identiteto (prindžarde pal o tipo, pal e sugestije vaš automatsko pherdipen thaj pal e anava katar sasti lava), sar i sako polje savo si markirime e `data-erata="off"`, na dikhen-pe.
- Jekh kimpo so sas varekana tipo `password` ačhel avri, vi pala jekh comutator „sikav e parola”.

## Paruvimata maškar e versii
- 0.5.2 (2026-12-26): butono „Rode nevi versija” ando popup; phandel pes ka `api.github.com` numa kana apasaren les.
- 0.5.0 (2026-11-28): e lavustika vaš sa e 27 čhiba si andre ando paketo; von si lokale fajlura thaj či anen nisavo kidipe datengo.
- 0.4.0 (2026-11-27): audit pe network-logura; maj zuralo tretmano vaš e kimpura vaš parola.
- 0.3.0 (2026-11-18): nisavo paruvipe ando tretmano le datengo.

## Kontakto
Pučhimata thaj raportura: https://github.com/chiuta/ERATA/issues
