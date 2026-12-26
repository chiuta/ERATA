# ERATA — Adatvédelem

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · **Magyar** · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Verzió: 0.5.2 · Utolsó frissítés: 2026. december 26.

**A szövege soha nem hagyja el az eszközét.** Az ERATA mögött nincs szerver, nincs fiók, nincs telemetria és nincs analitika.

## Mit tesz a bővítmény a szövegével
- Minden ellenőrzés (helyesírás, nyelvtan, írásjelezés, tipográfia, nyelvfelismerés) **helyben**, a bővítményen belül fut. A mező szövegét, amelybe ír, azokon az oldalakon olvassa ki a bővítmény, ahol fut, és kizárólag a bővítmény saját háttérszkriptjének adja át a böngésző bővítményüzenetein keresztül; a hálózaton soha nem küldi el.
- Az összes támogatott nyelv szótárai a bővítménnyel együtt szállított fájlok. A bővítménycsomagból töltődnek be, amikor egy nyelvet először használ; semmi sem töltődik le.
- A bővítmény telepítéskor **nem kér hálózati vagy gazdagép-engedélyt**; az egyetlen hálózatra képes engedély az alább leírt választható, csak localhostra szóló. Az oldalait tartalombiztonsági szabály zárja le, amely nem enged távoli szkriptet, keretet vagy adatot, kivéve az `api.github.com` verziólistáját (lásd lent). Egy automatizált hálózatinapló-ellenőrzés Chromiumban nem rögzített külső kérést a bővítménytől, és a fordítás megbukik, ha a kód bármilyen más hálózati hívást, eval-t vagy HTML-beszúrást tartalmaz.
- Engedélyek: `storage` és `activeTab`, valamint egy tartalomszkript minden oldalon és keretben (`<all_urls>`); a böngészők ezt úgy írják le, mint hozzáférést az adataidhoz minden weboldalon. A szkript csak a szerkeszthető szövegmezőkre reagál, és azok szövegét a bővítmény saját háttérfolyamatának adja át, soha nem egy weboldalnak vagy távoli kiszolgálónak (lásd az alábbi kivételt).

## Az egyetlen, választható kivétel
- Az „Átírás helyi modellel” funkció **alapértelmezés szerint ki van kapcsolva**. Ha bekapcsolja, az Ön által kiválasztott mondat elküldhető egy `localhost` / `127.0.0.1` címen lévő végpontra, amelyet Ön állít be. Az engedélyt a bővítmény csak a funkció bekapcsolásakor kéri, és más gazdagép nem engedélyezett: csak sima http-címek fogadhatók el a `localhost` / `127.0.0.1` gépen, hitelesítő adatok nélkül a címben, és más címre való átirányítást elutasít.

## Az Ön által indított verzióellenőrzés
- A felugró ablakban van egy „Új verzió keresése” gomb. A bővítmény csak akkor kéri le az `api.github.com` címről az ERATA kiadásainak nyilvános listáját (ha nincs kiadás, a címkékét), ha megnyomja. Ekkor a GitHub látja az IP-címét és a böngésző szokásos kérésfejléceit; szöveg, beállítás, szótár és süti nem kerül elküldésre, semmi nem töltődik le és nem települ, a választ pedig a bővítmény nem tárolja.

## Mi tárolódik, és hol
- A beállítások, a személyes szótár, a saját szabályok és az importált szótárak a böngésző `storage.local` tárolójában és az IndexedDB-ben vannak, kizárólag ezen az eszközön.
- Semmi sem szinkronizálódik fiókkal, és semmi sem kerül megosztásra a szerzővel.

## Mezők, amelyeket a bővítmény soha nem ellenőriz
- A jelszó-, e-mail-, fizetési kártya-, egyszeri kód-, cím- és hasonló azonosító mezőket (típus, automatikus kitöltési tippek és egész szavas nevek alapján felismerve), valamint a `data-erata="off"` jelöléssel ellátott mezőket figyelmen kívül hagyja.
- Az a mező, amely valaha `password` típusú volt, kizárva marad, a „jelszó megjelenítése” kapcsoló használata után is.

## Változások a verziók között
- 0.5.2 (2026-12-26): „Új verzió keresése” gomb a felugró ablakban; csak megnyomásakor lép kapcsolatba az `api.github.com` címmel.
- 0.5.0 (2026-11-28): mind a 27 nyelv szótára be van építve; ezek helyi fájlok, és nem járnak további adatgyűjtéssel.
- 0.4.0 (2026-11-27): hálózatinapló-vizsgálat; a jelszómezők szigorúbb kezelése.
- 0.3.0 (2026-11-18): az adatkezelésben nincs változás.

## Kapcsolat
Kérdések és bejelentések: https://github.com/chiuta/ERATA/issues
