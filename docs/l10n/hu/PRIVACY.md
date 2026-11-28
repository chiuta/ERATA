# ERATA — Adatvédelem

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · **Magyar** · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Verzió: 0.5.0 · Utolsó frissítés: 2026. november 28.

**A szövege soha nem hagyja el az eszközét.** Az ERATA mögött nincs szerver, nincs fiók, nincs telemetria és nincs analitika.

## Mit tesz a bővítmény a szövegével
- Minden ellenőrzés (helyesírás, nyelvtan, írásjelezés, tipográfia, nyelvfelismerés) **helyben**, a bővítményen belül fut.
- Az összes támogatott nyelv szótárai a bővítménnyel együtt szállított fájlok. A bővítménycsomagból töltődnek be, amikor egy nyelvet először használ; semmi sem töltődik le.
- A bővítmény **semmilyen hálózati engedélyt nem kér**. A Chromiumban végzett hálózatinapló-vizsgálat nem rögzített a bővítménytől származó külső kérést.

## Az egyetlen, választható kivétel
- Az „Átírás helyi modellel” funkció **alapértelmezés szerint ki van kapcsolva**. Ha bekapcsolja, az Ön által kiválasztott mondat elküldhető egy `localhost` / `127.0.0.1` címen lévő végpontra, amelyet Ön állít be. Az engedélyt a bővítmény csak a funkció bekapcsolásakor kéri, és más gazdagép nem engedélyezett.

## Mi tárolódik, és hol
- A beállítások, a személyes szótár, a saját szabályok és az importált szótárak a böngésző `storage.local` tárolójában és az IndexedDB-ben vannak, kizárólag ezen az eszközön.
- Semmi sem szinkronizálódik fiókkal, és semmi sem kerül megosztásra a szerzővel.

## Mezők, amelyeket a bővítmény soha nem ellenőriz
- A jelszó-, e-mail- és bankkártyamezőket, valamint a `data-erata="off"` jelöléssel ellátott mezőket a bővítmény figyelmen kívül hagyja.
- Az a mező, amely valaha `password` típusú volt, kizárva marad, a „jelszó megjelenítése” kapcsoló használata után is.

## Változások a verziók között
- 0.5.0 (2026-11-28): mind a 27 nyelv szótára be van építve; ezek helyi fájlok, és nem járnak további adatgyűjtéssel.
- 0.4.0 (2026-11-27): hálózatinapló-vizsgálat; a jelszómezők szigorúbb kezelése.
- 0.3.0 (2026-11-18): az adatkezelésben nincs változás.

## Kapcsolat
Kérdések és bejelentések: https://github.com/chiuta/ERATA/issues
