# ERATA — Privateco

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · **Esperanto** · [Latina](../la/PRIVACY.md)

Versio: 0.5.0 · Laste ĝisdatigita: la 28-an de novembro 2026

**Via teksto neniam forlasas vian aparaton.** ERATA havas nek servilon, nek konton, nek telemetrion, nek analitikon.

## Kion la etendaĵo faras pri via teksto
- La tuta kontrolado (literumado, gramatiko, interpunkcio, tipografio, lingvodetekto) funkcias **loke**, ene de la etendaĵo.
- La vortaroj por ĉiuj subtenataj lingvoj estas dosieroj liverataj ene de la etendaĵo. Ili estas ŝargataj el la etendaĵa pakaĵo, kiam lingvo estas unuafoje uzata; nenio estas elŝutata.
- La etendaĵo petas **neniun retan permeson**. Kontrolo de la reta protokolo en Chromium registris neniun eksteran peton de la etendaĵo.

## La sola nedeviga escepto
- „Reverki per loka modelo” estas **defaŭlte malŝaltita**. Se vi ŝaltas ĝin, frazo, kiun vi elektas, povas esti sendata al finpunkto ĉe `localhost` / `127.0.0.1`, kiun vi mem agordas. La permeso estas petata nur kiam vi ŝaltas la funkcion, kaj neniu alia gastiganto estas permesata.

## Kio estas konservata, kaj kie
- La agordoj, via persona vortaro, viaj propraj reguloj kaj ĉiuj vortaroj, kiujn vi importas, estas konservataj en `storage.local` kaj IndexedDB de la retumilo, nur en ĉi tiu aparato.
- Nenio estas sinkronigata kun konto kaj nenio estas kunhavigata kun la aŭtoro.

## Kampoj, kiuj neniam estas kontrolataj
- Kampoj por pasvorto, retpoŝto kaj pagokarto, kaj ĉiu kampo markita per `data-erata="off"`, estas ignorataj.
- Kampo, kiu iam estis de la tipo `password`, restas ekskludita, eĉ post uzo de la ŝaltilo „montri pasvorton”.

## Ŝanĝoj inter versioj
- 0.5.0 (2026-11-28): la vortaroj por ĉiuj 27 lingvoj estas inkluzivitaj; ili estas lokaj dosieroj kaj aldonas neniun kolektadon de datumoj.
- 0.4.0 (2026-11-27): kontrolo de la reta protokolo; pli strikta traktado de pasvortaj kampoj.
- 0.3.0 (2026-11-18): neniu ŝanĝo en la traktado de datumoj.

## Kontakto
Demandoj kaj raportoj: https://github.com/chiuta/ERATA/issues
