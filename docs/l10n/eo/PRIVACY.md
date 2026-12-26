# ERATA — Privateco

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · **Esperanto** · [Latina](../la/PRIVACY.md)

Versio: 0.5.2 · Laste ĝisdatigita: la 26-an de decembro 2026

**Via teksto neniam forlasas vian aparaton.** ERATA havas nek servilon, nek konton, nek telemetrion, nek analitikon.

## Kion la etendaĵo faras pri via teksto
- La tuta kontrolado (literumado, gramatiko, interpunkcio, tipografio, lingvodetekto) funkcias **loke**, ene de la etendaĵo. La teksto de la kampo, en kiun vi skribas, estas legata en la paĝoj, kie la etendaĵo funkcias, kaj estas transdonata nur al la propra fona skripto de la etendaĵo per la mesaĝado de etendaĵoj de la foliumilo; ĝi neniam estas sendata tra la reto.
- La vortaroj por ĉiuj subtenataj lingvoj estas dosieroj liverataj ene de la etendaĵo. Ili estas ŝargataj el la etendaĵa pakaĵo, kiam lingvo estas unuafoje uzata; nenio estas elŝutata.
- La etendaĵo ĉe instalo **petas neniun permeson pri reto aŭ gastigo**; la sola permeso kapabla uzi la reton estas la libervola, nur por localhost, priskribita sube. Ĝiaj paĝoj estas ŝlositaj per enhava sekureca politiko, kiu ne permesas forajn skriptojn, kadrojn aŭ datenojn, krom la versiolisto de `api.github.com` (vidu sube). Aŭtomatigita revizio de la reta protokolo en Chromium registris neniun eksteran peton de la etendaĵo, kaj la konstruo malsukcesas se la kodo enhavas ajnan alian retan alvokon, eval aŭ enmeton de HTML.
- Permesoj: `storage` kaj `activeTab`, plus enhavoskripto en ĉiu paĝo kaj kadro (`<all_urls>`); foliumiloj priskribas tion kiel aliron al viaj datumoj en ĉiuj retejoj. La skripto reagas nur al redakteblaj tekstokampoj kaj transdonas ilian tekston al la propra fona procezo de la etendaĵo, neniam al retejo aŭ fora servilo (vidu la escepton sube).

## La sola nedeviga escepto
- „Reverki per loka modelo” estas **defaŭlte malŝaltita**. Se vi ŝaltas ĝin, frazo, kiun vi elektas, povas esti sendata al finpunkto ĉe `localhost` / `127.0.0.1`, kiun vi mem agordas. La permeso estas petata nur kiam vi ŝaltas la funkcion, kaj neniu alia gastiganto estas permesata: oni akceptas nur simplajn http-adresojn ĉe `localhost` / `127.0.0.1`, sen identigiloj en la adreso, kaj plusendo al ajna alia adreso estas rifuzata.

## La kontrolo de versio, kiun vi mem lanĉas
- La ŝprucfenestro havas butonon „Kontroli ĉu estas nova versio”. Nur kiam vi premas ĝin, la etendaĵo petas de `api.github.com` la publikan liston de eldonoj de ERATA (aŭ de etikedoj, se ne estas eldonoj). GitHub tiam vidas vian IP-adreson kaj la kutimajn kapliniojn de la peto de via retumilo; neniu teksto, agordo, vortaro aŭ kuketo estas sendata, nenio estas elŝutata aŭ instalata, kaj la respondo ne estas konservata.

## Kio estas konservata, kaj kie
- La agordoj, via persona vortaro, viaj propraj reguloj kaj ĉiuj vortaroj, kiujn vi importas, estas konservataj en `storage.local` kaj IndexedDB de la retumilo, nur en ĉi tiu aparato.
- Nenio estas sinkronigata kun konto kaj nenio estas kunhavigata kun la aŭtoro.

## Kampoj, kiuj neniam estas kontrolataj
- La kampoj por pasvorto, retpoŝto, pagokarto, unufoja kodo, adreso kaj similaj identecaj kampoj (rekonitaj laŭ tipo, aŭtomplenigaj indikoj kaj tutvortaj nomoj), same kiel ĉiu kampo markita per `data-erata="off"`, estas ignorataj.
- Kampo, kiu iam estis de la tipo `password`, restas ekskludita, eĉ post uzo de la ŝaltilo „montri pasvorton”.

## Ŝanĝoj inter versioj
- 0.5.2 (2026-12-26): butono „Kontroli ĉu estas nova versio” en la ŝprucfenestro; ĝi kontaktas `api.github.com` nur kiam vi premas ĝin.
- 0.5.0 (2026-11-28): la vortaroj por ĉiuj 27 lingvoj estas inkluzivitaj; ili estas lokaj dosieroj kaj aldonas neniun kolektadon de datumoj.
- 0.4.0 (2026-11-27): kontrolo de la reta protokolo; pli strikta traktado de pasvortaj kampoj.
- 0.3.0 (2026-11-18): neniu ŝanĝo en la traktado de datumoj.

## Kontakto
Demandoj kaj raportoj: https://github.com/chiuta/ERATA/issues
