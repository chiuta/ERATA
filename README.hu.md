# ERATA — offline helyesírás- és nyelvhelyesség-ellenőrző böngészőhöz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Magyar** · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verzió: 0.5.2 · Utolsó frissítés: 2026. december 26.

Az ERATA egy böngészőbővítmény, amely a helyesírást, a nyelvtant, az írásjelezést és a tipográfiát **teljes egészében az Ön eszközén** ellenőrzi. Nincs fiók, nincs szerver, nincs telemetria: a szövege soha nem hagyja el a számítógépét. „Clean-room” módszerrel készült (lásd: [CLEANROOM.md](CLEANROOM.md)), és Apache-2.0 licenc alatt érhető el.

## Funkciók
- Működik `textarea`, `input` és `contenteditable` mezőkben, a gazdag szövegszerkesztőkben is. Az aláhúzásokat külön réteg rajzolja, és **soha nem módosítják az oldal DOM-ját**.
- **Nyelvfelismerés bekezdésenként**: az idegen nyelvű részek nem okoznak téves riasztást.
- **Részletes román támogatás**: ș/ț vesszővel cedilla helyett, „să/sa”, „într-un”, „între 5 și 10”, vessző a „dar/însă” előtt, kisbetűs hónapnevek, pleonazmusok, klitikumok és egyebek.
- **Diakritikus jelek visszaállítása** (ro, fr, es, pt), csak ott, ahol a javítás egyértelmű.
- Akadálymentes jelölések: a hibatípusok a vonal alakjában is különböznek (hullámos, folytonos, szaggatott, pontozott), nem csak a színben.
- Személyes szótár, saját szabályok (regex), webhelyenkénti kapcsoló, beállítások importja és exportja, tetszőleges Hunspell-szótár importálása.
- Szövegstúdió oldal, „Mind javítása”, olvashatósági mutató, két stílusellenőrzés (nagyon hosszú mondatok, közeli ismétlések).
- Opcionális átfogalmazás **helyi** modellel (OpenAI-kompatibilis végpont, kizárólag `localhost` címen), alapértelmezés szerint kikapcsolva.
- Felület 27 nyelven: a 8 alapnyelv (ro, en, fr, it, es, pt, de, hu), Románia nemzeti kisebbségeinek nyelvei, valamint – a 0.5.0 újdonságaként – az eszperantó és a latin. A felület nyelve független az ellenőrzött nyelvtől.

Billentyűparancsok: az `Alt+Shift+F` mindent kijavít az aktív mezőben, az `Alt+Shift+E` az aktuális webhelyen be- vagy kikapcsolja az ERATA-t. Billentyűzet: Alt+Shift+Szóköz javaslatok · Alt+Shift+M menü · Esc bezárás.

## Minden beállítás és funkció
Minden, amit beállíthatsz vagy használhatsz, egy helyen.

- **Ellenőrzési kategóriák.** A helyesírás, a nyelvtan, az írásjelek, a tipográfia és a stílus külön-külön kapcsolható be vagy ki.
- **Nyelvek.** Automatikus felismerés bekezdésenként, vagy kényszerített nyelv egy mezőhöz (mezőmenü, Szövegstúdió); alapértelmezett nyelv; az angol változata: US + GB, csak US vagy csak GB.
- **Felület.** 27 felületi nyelv, függetlenül az ellenőrzött nyelvtől; jobbról balra elrendezés jiddishez.
- **Stílustippek.** A „hosszú mondat” küszöbe (15–120 szó, alapértelmezés 40) és jelzés a közeli ismétlésekre.
- **Saját szótár és mellőzés.** Szó hozzáadása, egy jelzés mellőzése, egy szabály kikapcsolása (a beállításokban visszakapcsolható), az ERATA kikapcsolása egy webhelyen; általános be/ki kapcsoló.
- **Saját szabályok.** Saját regex-szabályok mintával, helyettesítéssel, üzenettel és nyelvvel; a nem biztonságos vagy túl bonyolult mintákat elutasítja.
- **Szótárak.** Mind a 27 nyelv szótárának állapota; Hunspell-szótár importálása (.aff + .dic, vagy ZIP/.oxt/.xpi) és későbbi eltávolítása; választható helyesírás-ellenőrzés részleges szólistákkal.
- **Mind javítása és ékezetek.** „Mind javítása”, ékezetek visszaállítása (ro, fr, es, pt) és a Szövegstúdió oldal másolás gombbal.
- **Helyi átírás.** Alapból ki van kapcsolva: a modell neve és egy csak localhost címen lévő végpont; a böngésző engedélyt kér.
- **A mezőben.** A mezőn belüli jelvény be- vagy kikapcsolása; a böngésző beépített helyesírás-ellenőrzőjének elrejtése; a `data-erata="off"` jelölésű mezőket kihagyja.
- **Biztonsági mentés.** Az összes beállítás exportálása és importálása JSON-fájlként.
- **Billentyűparancsok.** Alt+Shift+F mindent javít · Alt+Shift+E be/ki ezen a webhelyen · Alt+Shift+Space javaslatok · Alt+Shift+M menü · Esc bezár.
- **Akadálymentesség.** A jelölések a vonal alakjában különböznek; a felület követi a rendszer sötét témáját, nagy kontrasztját, kényszerített színeit és a mozgáscsökkentést; billentyűzettel kezelhető; a javításokat felolvasóprogramnak jelzi.

## Támogatott nyelvek — ami valóban megvan
A 0.5.0 óta mind a 27 nyelvhez tartozik beépített szótár, de a minőség, a kor és a licenc nagyon eltér. A táblázat a `dict/meta.json` fájlból készül (a `dict/LICENSES.md`-vel együtt ez a mérvadó forrás); a „Szabályok” oszlop a nyelvspecifikus szabályobjektumokat számolja.

| Nyelv | Helyesírás | Szótár verziója | Upstream dátum | Használt licenc | Minőség | Szabályok |
|---|---|---|---|---|---|---|
| English (en) | beépített | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | teljes | 5 |
| Română (ro) | beépített | 3.3.10 | 2026-07-27 | MPL-1.1 | teljes | 18 |
| Français (fr) | beépített | 7.7 | 2026-07-04 | MPL-2.0 | teljes | 5 |
| Italiano (it) | beépített | 5.1.1 | 2022-11-11 | GPL-3.0 | teljes | 11 |
| Español (es) | beépített | 2.9 | 2025-02-13 | MPL-1.1 | teljes | 3 |
| Português (pt) | beépített | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | teljes | 2 |
| Deutsch (de) | beépített | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | teljes | 13 |
| Magyar (hu) | beépített | 1.9 | 2025-12-16 | MPL-2.0 | teljes | 12 |
| Українська (uk) | beépített | 6.7.5 | 2026-02-25 | MPL-1.1 | teljes | 15 |
| Türkçe (tr) | beépített | 1.1.1 | 2023-12-30 | MPL-2.0 | teljes | 13 |
| Qırımtatarca (crh) | beépített, alapból kikapcsolva | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | szólista | 6 |
| Русский (ru) | beépített | 1.0.9 | 2026-08-19 | MPL-2.0 | teljes | 15 |
| Српски (sr) | beépített | 2019-04 | 2019-04-20 | MPL-2.0 | teljes | 13 |
| Slovenčina (sk) | beépített | 2.4.8 | 2024-09-13 | MPL-1.1 | teljes | 11 |
| Български (bg) | beépített | 4.x | 2018-06-29 | GPL-2.0 | teljes | 14 |
| Hrvatski (hr) | beépített | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | teljes | 12 |
| Ελληνικά (el) | beépített | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | teljes | 12 |
| ייִדיש (yi) | beépített | 9f537e5 | 2017-05-11 | GPL-3.0 | teljes | 6 |
| Čeština (cs) | beépített | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | teljes | 13 |
| Polski (pl) | beépített | 20260511 | 2026-06-10 | MPL-1.1 | teljes | 11 |
| Հայերեն (hy) | beépített | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | teljes | 13 |
| Русиньскый (rue) | beépített, alapból kikapcsolva | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | szólista | 6 |
| Shqip (sq) | beépített | 1.26.11 | 2026-11-06 | GPL-3.0 | teljes | 9 |
| Македонски (mk) | beépített | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | teljes | 10 |
| Romani (rmy) | beépített, alapból kikapcsolva | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | szólista | 5 |
| Esperanto (eo) | beépített | 2021-04 | 2021-04-11 | GPL-2.0 | teljes | 11 |
| Latina (la) | beépített | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | teljes | 5 |

- **Minőség.** A *teljes* valódi Hunspell-szótár. A *szólista* (crh, rmy, rue) ez a projekt által szabad forrásokból épített részleges lista: azonos területű szövegen kb. 92–94%-os, szakszövegen csak 44–67%-os lefedettséggel. E háromnál a helyesírás-ellenőrzés **alapból ki van kapcsolva**; ha a beállításokban bekapcsolja, csak diszkrét jelzéseket ad, több téves riasztással.
- **Licencek.** A szótárak harmadik felek adatai saját licenccel, nem Apache-2.0 alatt. Többjük csak GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh), és GPL alatt szállítjuk őket, változtatás nélkül, csupán UTF-8-ra átkódolva; ahol a szerzők több licencet kínálnak, az oszlop azt mutatja, amelyik alatt az ERATA terjeszti. Részletek: [dict/LICENSES.md](dict/LICENSES.md). A hr esetében a forrásfájl csak „LGPL/SISSL”-t ír, így az LGPL verziója (2.1) ott nincs megadva.
- **Szabályok.** Minden nyelv megkapja a 12 közös szabályt és a 2 stílusellenőrzést is. A számok szabályobjektumokat jelölnek (sok közülük több mintát fog össze), a helyességről nem mondanak semmit; a román a legmélyebb, az en, es, pt, fr, la és rmy csak néhány szabállyal bír.
- Bármely más Hunspell-szótár importálható `.aff` + `.dic` párként vagy egyetlen párt tartalmazó ZIP/`.oxt`/`.xpi` csomagként; a nyelvfelismerő csak a fenti 27 nyelvet ismeri. Legfeljebb négy szótár marad a memóriában (LRU); a tömörített csomag kb. 37 MB.

## Fordítások
A felület, ez a README és a bemutatóoldal 27 nyelven létezik. Közülük nyolc (ro, en, fr, it, es, pt, de, hu) a projekt alapnyelve; tizenhét a 0.4.0-ban, kettő (eszperantó és latin) a 0.5.0-ban került be. **Gépi fordítás, anyanyelvi beszélő még nem nézte át. A javításokat szívesen fogadjuk: https://github.com/chiuta/ERATA/issues** Legkisebb megbízhatóság: ruszin, romani, krími tatár, jiddis és latin; közepes: örmény és albán. A `docs/l10n/` alatti dokumentumok szintén gépi fordítások, és az angol szöveg az irányadó. A felület lefordítása nem ad helyesírás-ellenőrzést: a ténylegesen ellenőrzöttekért lásd a fenti táblázatot.

## Adatvédelem
Az ellenőrzés teljes egészében a bővítményen belül zajlik. Nincs ERATA-szerver, fiók, telemetria vagy analitika, és a bővítmény nem kér hálózati engedélyt. Az egyetlen kivétel az opcionális, alapból kikapcsolt helyi átfogalmazás, amely egy mondatot küldhet az Ön által választott `localhost`/`127.0.0.1` végpontra. A beállítások, a személyes szótár és az importált szótárak a `storage.local` és az IndexedDB tárolóban maradnak, az Ön eszközén. A jelszó-, e-mail- és bankkártyamezőket, valamint a `data-erata="off"` jelölésű mezőket a bővítmény figyelmen kívül hagyja. Ettől függetlenül a felugró ablak „Új verzió keresése” gombja az `api.github.com` címről kéri le a kiadások listáját, csak akkor, ha megnyomja: ekkor a GitHub látja az IP-címét, a szövege viszont nem kerül elküldésre. Részletek: [PRIVACY.md](PRIVACY.md).

## Telepítés
Egyelőre az ERATA-t forrásból kell lefordítani.
```bash
npm i && npm run dicts && npm run build
```
- **Követelmények:** Chromium-alapú böngészők (Chrome, Edge, Opera) 120-as vagy újabb verziója; Firefox 142 vagy újabb; Safari 17 vagy újabb (nem tesztelt).
- **Chrome / Edge / Opera:** nyissa meg a `chrome://extensions` oldalt, kapcsolja be a fejlesztői módot, válassza a „Kicsomagolt bővítmény betöltése” lehetőséget, és jelölje ki a `dist/chrome` mappát.
- **Firefox:** nyissa meg az `about:debugging` oldalt, válassza az „Ideiglenes kiegészítő betöltése” lehetőséget, és jelölje ki a `dist/firefox/manifest.json` fájlt.
- **Safari (Xcode-on keresztül, csak macOS):** `xcrun safari-web-extension-converter dist/safari`, majd fordítsa le és futtassa a létrehozott Xcode-projektet. A Safari-változatot a szerző **nem tesztelte**; lásd: [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
Az ERATA semmit sem tartalmaz és semmit sem származtat a LanguageTool vagy bármely más ellenőrző kódjából, szabályaiból (XML/Java), adataiból vagy üzenetszövegeiből. A Hunspell-elemző, a szabályok, a nyelvfelismerő és a javaslatalgoritmusok a nulláról készültek, nyilvános formátumleírások, valamint a nyelvtanról és a tipográfiáról szerzett általános ismeretek alapján. A mellékelt szótárak független Hunspell-projektek, saját licenccel ([dict/LICENSES.md](dict/LICENSES.md)). A teljes módszertan: [CLEANROOM.md](CLEANROOM.md).

## Összehasonlítás az alternatívákkal (röviden és őszintén)
A teljes változat forrásokkal és fenntartásokkal: [docs/COMPARISON.md](docs/COMPARISON.md). A versenytársakra vonatkozó adatok 2026-11-18-án elért nyilvános oldalakról származnak; ami ott *nem ellenőrzött* jelölést kapott, az nem megerősített.

- **LanguageTool, Grammarly, Microsoft Editor:** a nagy nyelveken jóval szélesebb nyelvtani lefedettség (a LanguageTool angolra, franciára, németre, spanyolra és portugálra több ezres szabályszámot közöl), emellett érthetőséget javító és átfogalmazó funkciók, Google Docs és mobil támogatás. Alapértelmezés szerint a szolgáltató szervereire küldik a szöveget. Az ERATA nem.
- **Harper:** szintén teljesen helyi és nagyon aktív, de csak angolra.
- **A böngésző beépített helyesírás-ellenőrzője:** alap módban helyi, csak helyesírást ellenőriz, nyelvtant nem.
- **Vale és LTeX+:** fejlesztőknek szóló eszközök (szerkesztők, parancssor), nem böngészőbővítmények.
- **Hol hasznos az ERATA:** helyi bővítmény, amely a helyesírás-ellenőrzést célzott szabályokkal ötvözi románra, franciára, spanyolra, portugálra és angolra, diakritikus jelek visszaállításával, saját szabályokkal és importált szótárakkal. A románnál a talált források szerint a bevett megoldások viszonylag gyengék (Microsoft Editor: csak helyesírás; a LanguageTool projektoldala nem mutat friss szabályváltozást a románhoz); ez nyilvános állításokon alapul, nem összehasonlító teszten.
- **Hol marad alul:** az ERATA-ban kb. 270 nyelvspecifikus szabályobjektum van 27 nyelv között elosztva, plusz 12 közös szabály és 2 stílusellenőrzés (durva, nem auditált objektumszám), szemben a LanguageTool nagy nyelvenkénti több ezer szabályával; a 0.4.0 óta hozzáadott nyelvek többségében 5–15 szabály van, és főleg a szótári helyesírásra támaszkodnak. Független korpuszon nincs pontosság/fedés mérés: az értékelési készleteket a szerző írta.

## Ismert korlátok
- Jóval kevesebb nyelvtani szabály, mint a hosszú ideje fejlesztett ellenőrzőkben; nincs statisztikai réteg a létező szavakkal elkövetett hibákra.
- Egy mező szövegének csak az első 80 000 karaktere kerül ellenőrzésre; a többi ellenőrizetlen marad.
- Nincs Google Docs (vászonalapú szerkesztő), nincs mobil, nincs asztali vagy szövegszerkesztő-integráció.
- Az automatikus tesztek csak Chromiumon futnak. A Firefox átmegy a `web-ext lint` ellenőrzésen, de itt böngészőben nem futtattuk. A Safari nincs tesztelve.
- A krími tatárnak, a ruszinnak és a romaninak csak részleges szólistája van: a helyesírás-ellenőrzés alapból ki van kapcsolva, bekapcsolva több téves riasztást ad. A többi szótár kora és minősége eltér (néhány 2017–2019-es).
- A beépített GPL-szótárak saját licencükkel szállnak, nem Apache-2.0 alatt. A csomag tömörítve kb. 37 MB (kicsomagolva kb. 150 MB), mert 30 szótárat tartalmaz.
- A felület és a dokumentumok fordításai átnézetlen gépi fordítások, az értékelési készleteket pedig a szerző írta, így nem független mércék.
- Nincs független akadálymentességi audit.
- A projekt új (az első kiadások 2026. november 18-i keltezésűek): még nincs felhasználói bázis és előzmény.

## Fejlesztés
Node.js >= 24 szükséges.
```bash
npm i            # függőségek telepítése
npm run dicts    # a Hunspell-szótárak másolása a dict/ mappába
npm test         # egységtesztek
npm run build    # létrehozza a dist/chrome, dist/firefox, dist/safari mappát
```
Az `npm run pack` ezen felül `.zip` csomagokat is készít.

## Mellékelt szótárak és a GPL

A szótárak harmadik féltől származó adatok, saját licenccel (nem Apache-2.0); több közülük kizárólag GPL-es. A csomag továbbterjesztésekor ezeket a licenceket be kell tartani. A teljes, irányadó magyarázat (angolul): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licenc
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Lásd: [LICENSE](LICENSE). A mellékelt szótárak megtartják saját licencüket ([dict/LICENSES.md](dict/LICENSES.md)).

## Támogatás
Ha az ERATA hasznos az Ön számára, támogathatja a fejlesztését: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Minőség és biztonság

Sebezhetőségek bejelentése: [SECURITY.md](SECURITY.md). Függőségek frissítése: Dependabot. Megjegyzések a tesztek állapotáról (angolul): [README.md](README.md#quality-and-security).
