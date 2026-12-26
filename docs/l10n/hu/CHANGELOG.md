# Változásnapló

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · **Magyar** · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Verzió: 0.5.2 · Utolsó frissítés: 2026. december 26.

## 0.5.2 — 2026-12-26
### Hozzáadva
- **„Új verzió keresése”** gomb a felugró ablakban, a felület mind a 27 nyelvén. Csak megnyomásakor kéri le az `api.github.com` címről a kiadások listáját, és megmondja, van-e újabb; semmit nem tölt le és nem telepít. Ekkor a GitHub látja az IP-címét. A tartalombiztonsági szabály mostantól az `api.github.com` felé is engedi a kapcsolatot, más külső cím felé nem; nincs új engedély.

## 0.5.1 — 2026-11-28
### Módosítva
- **Biztonsági audit.** Az oldalszkript és a háttérszkript közti üzenetváltás korlátozott; tartalombiztonsági szabály zárja le a bővítmény oldalait (nincs távoli szkript, keret vagy adat); a választható helyi modellel való átfogalmazás csak egyszerű http-címeket fogad el a `localhost` / `127.0.0.1` gépen, hitelesítő adatok nélkül, és elutasítja az átirányításokat; a fordítás reprodukálható, és bármilyen más hálózati hívásnál, eval-nál vagy HTML-beszúrásnál megbukik; a `LICENSE` és a `NOTICE` a csomag része; a CI-műveletek commit SHA-ra vannak rögzítve.
- **Szótárlicencek.** Minden szótárhoz mellékeljük a licencközleményeket; a bolgár most GPL-2.0 alatt kerül terjesztésre (a rögzített upstream revízió csak ezt a szöveget tartalmazza; a hármas licencet csak az npm-metaadatok igazolják), és bekerül a „csak GPL” listába; a horvátnál a README jelzi, hogy az LGPL verziója upstream nincs megadva.

### Javítva
- **Dokumentáció, fordítások és weboldal:** a Safari telepítési parancsa (`dist/safari`), elavult vagy ellenőrizetlen állítások az összehasonlításokban, méretek és verziók, egy követelménysor, kevert írásrendszerek és terminológia javítása a felületen és a README-kben, a valós engedélyekhez igazodó adatvédelmi szöveg, az oldal meta-címkéi, jobbról balra elrendezés és túlcsordulás kis képernyőn.
- Vegyes javítások a motor és a bővítmény auditjaiból.

## 0.5.0 — 2026-11-28
### Hozzáadva
- **27 nyelv**: az eszperantó és a latin csatlakozik a 0.4.0 25 nyelvéhez (felület, README, bemutatóoldal, szabálycsomagok, szótárak). Fordításaik gépi fordítások, amelyeket anyanyelvi beszélők még nem ellenőriztek (legalacsonyabb megbízhatóság: latin, valamint rue, rmy, crh, yi; közepes: hy, sq).
- **Mind a 27 nyelvhez mellékelt Hunspell-szótárak** (30 szótárfájl: az en-GB, a pt-PT és a latin betűs szerb változatok). Korábban csak a ro, en, fr, es és pt volt mellékelve. Minden szótár megtartja saját licencét, amely a verzióval, az eredeti dátumával és az SHA-256-tal együtt a `dict/LICENSES.md` és a `dict/meta.json` fájlban szerepel; többen kizárólag GPL alatt állnak (de, it, cs, bg, mk, eo, la, sq, yi, crh), és GPL alatt kerülnek terjesztésre, nem MIT alatt.
- **Részleges szólisták**, amelyeket a projekt szabad forrásokból állított össze a krími tatár, a ruszin és a romani nyelvhez (az azonos területű szövegek kb. 92–94%-át, a szakszövegek 44–67%-át fedik le). A velük végzett helyesírás-ellenőrzés **alapértelmezetten ki van kapcsolva**; egy beállítás bekapcsolja, és csak diszkrét jelzéseket mutat.
- Saját szabálycsomagok mind a 27 nyelvhez (kb. 270 nyelvspecifikus szabályobjektum, plusz 12 közös szabály és 2 stílusellenőrzés); a német és az olasz csomag maroknyi szabályról 13-ra, illetve 11-re bővült. A nyilvántartást az `npm run rules` állítja elő.
- **Szótárimport ZIP-ből** (`.zip`, `.oxt`, `.xpi`), amely pontosan egy `.aff` és egy `.dic` fájlt tartalmaz, a fájlpár mellett; egy minimális beépített ZIP-olvasó olvassa, semmi nem kerül lemezre.
- A nyelvfelismerés kiterjesztve mind a 27 nyelvre, rövid töredékekből álló kiértékelő készlettel.
- Frissített dokumentáció: a `dict/meta.json` alapján generált README-táblázat, naprakésszé tett `docs/COMPARISON.md`, nyelvsávok minden lefordított dokumentumon (`node scripts/doc-bars.mjs`).

### Módosítva
- A szótárak késleltetve töltődnek be, egy nyelv első használatakor, és legfeljebb négy marad a memóriában (LRU, a nemrég használtak védelmével és szigorú felső határral), így a több nyelvű dokumentum nem tölti újra őket minden bekezdésnél. A csomag mérete kb. 3 MB-ról kb. 37 MB-ra nőtt tömörítve.
- Hunspell-motor: a homonim szócikkek megtartják saját jelölőiket, előtag és utótag kombinációi, cirkumfixumok, összetett szavak polinomiális időben, görög nagybetűk tonosz nélkül, török nyelvek aposztrófos toldalékai, opcionális makronok a latinban, egyenértékű jiddis írásmódok.

### Javítva
- Az a nyelvi szabály, amely ugyanarra a tartományra javaslatot tesz, mostantól elsőbbséget élvez az általános helyesírási jelzéssel szemben; a pusztán kis- és nagybetűs változtatást már nem kínáljuk biztonságos javításként (németben soha, ahol a nagybetű a főneveket különbözteti meg).
- A helyesírás-ellenőrzés csak a bekezdés nyelvének írásrendszerében írt szavakat vizsgálja; a kötőjeles összetételek csak az ismeretlen részeket jelzik.
- Szabályok: téves riasztások és elmulasztott találatok javítva több közös, valamint német és olasz szabályban.

### Ismert hiányosságok
- A felület és a dokumentumok minden fordítása ellenőrizetlen gépi fordítás; az angol szöveg az irányadó.
- A kiértékelő készleteket a szerző írta; nincs független teljesítménymérő. A szabálycsomagok a legtöbb nyelven kicsik.
- A Firefoxot lintelik, nem futtatják; a Safari nincs tesztelve. A részleges szólisták bekapcsolva több téves riasztást okoznak.

## 0.4.1 — 2026-11-28
### Javítva
- Az aláhúzások és a lebegő kártya a mező belső margójával el voltak tolva az `<input>` elemekben Chrome 159 alatt, amely beviteli mezők esetén a `clientLeft`/`clientWidth` révén a tartalmi dobozt (nem a belső margó dobozát) adja vissza. A mező dobozát most olyan módon származtatjuk, amely mindkét viselkedéssel működik. Akkor derült ki, amikor a Chromium-auditot újabb böngészőn futtattuk CI-ben.
- Tesztkészlet: a szöveg szubpixeles (LCD) élsimítása vöröses szegélyeket hagyott, amelyeket a pixelellenőrzések aláhúzásnak számoltak a CI-futtatón; az audit ezt mostantól kikapcsolja, és a CI-ben ismét blokkoló. A hibák képernyőképei és a geometriai diagnosztika megmaradnak.

## 0.4.0 — 2026-11-27
### Hozzáadva
- Felület, README és bemutatóoldal **25 nyelven**: a 8 fő nyelv, valamint Románia nemzeti kisebbségeinek nyelvei (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). A 17 új nyelv gépi fordítás, amelyet anyanyelvi beszélők még nem ellenőriztek (legalacsonyabb megbízhatóság: rue, rmy, crh, yi; közepes: hy, sq). Áruházi metaadatok (`_locales`) csak a böngészők áruházai által elfogadott területi beállításokhoz. A jiddis megjelenítése jobbról balra történik.
- Billentyűzetes elérés: az `Alt+Shift+Space` megnyitja a javaslatokat a kurzornál, az `Alt+Shift+M` megnyitja a mező menüjét; fókuszcsapda, Esc, fókusz-visszaállítás, lokalizált ARIA-címkék.
- `npm run eval`: pontosság/fedés/F1 nyelvenként és szabályonként egy, a szerző által írt címkézett készleten (nem független), téves riasztások 1000 szóra a szerző által írt helyes korpuszokon, nyelvfelismerési arány.
- A bemutatóoldalt mostantól a `docs/index.src.html` + `docs/i18n/*.js` fájlokból állítjuk össze (`npm run site`); a felület szövegei az `extension/i18n/*.js` fájlokban vannak.

### Javítva (második ellenséges audit)
- Motor: négyzetes időigény 1 MB-os bemeneten (mondatokra bontás, szavak környezetének vizsgálata, RO_SA): több mint 120 s-ról 4 s alá; szigorú időkeret.
- Hunspell: végtelen ciklus a `REP ^`/`$` esetén, exponenciális összetett szavak, lassú francia javaslatok (~1,2 s-ról ~0,2 s-ra); a hibás/BOM-os/CRLF-es/UTF-16-os/régi kódolású szótárak figyelmeztetésekkel töltődnek be kivétel dobása helyett.
- Szabályok: téves riasztások/elmulasztott találatok az EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM szabályokban; a tulajdonnevek és az idegen nyelvű idézetek már nem váltanak ki helyesírási riasztást; három nem idempotens `fixAll` eset.
- Nyelvfelismerés rövid töredékeken (3–50 szó): 76,9%-ról 97,5%-ra a szerző készletén.
- Gyorsítótár: aláírás-ütközések, érvénytelenítés utáni elavult eredmények, hibás szótár általi megmérgezés; a beállítások megtisztítva; a nem biztonságos (ReDoS) felhasználói szabályokat a motor és a bővítmény is elutasítja lokalizált üzenettel.
- Bővítmény: a felület láthatatlan volt modális `<dialog>`/popover/teljes képernyő alatt (most a legfelső rétegben van); hiányzó aláhúzások szigorú CSP alatt; hibás geometria CSS-transzformációk, nagyítás, függőleges szöveg, RTL és levágott görgethető tárolók esetén; az IME-szerkesztés, a natív visszavonás és a kijelölés védett; az alvó/árva service worker kezelve (újrapróbálkozás, „kapcsolat megszakadt” jelvény).
- Adatvédelem: a szövegre átváltott jelszómező („jelszó megjelenítése”) továbbra is ki van zárva; az érzékeny mezők felismerése a `type`/`autocomplete`/`inputmode` attribútumokat használja a név szerinti széles reguláris kifejezés helyett; a hálózati napló 0 külső kérést mutat a bővítménytől.
- Kisegítő lehetőségek: AA kontrasztpaletta, kényszerített színmód javításai, „Ellenőrzés…” állapot.

### Ismert hiányosságok
- A motor üzenetei (a szabályok magyarázatai) csak az ellenőrzött nyelven/angolul lokalizáltak, a 25 felületi nyelven nem.
- A kiértékelő készleteket a szerző írta; nincs független teljesítménymérő. Nincs helyesírás-ellenőrzés a magyarhoz vagy más kisebbségi nyelvhez: a felület lefordítása nem ad hozzá szótárt.
- A Firefoxot lintelik, nem futtatják; a Safari nincs tesztelve. Az elforgatott contenteditable mezőn nincsenek aláhúzások; az apró iframe-ek levágják a kártyát.

## 0.3.0 — 2026-11-18
- A motor, a szabályok és a bővítmény ellenséges auditja.
- Hozzáadva a `docs/COMPARISON.md`: ellenséges, forrásokkal alátámasztott összehasonlítás az alternatívákkal (az ellenőrizetlen tények jelölve vannak).
- A felület 8 nyelven érhető el: ro, en, fr, it, es, pt, de, hu.
- Dokumentáció 8 nyelven (README.md plusz README.ro/fr/it/es/pt/de/hu.md); a README mostantól pontosan közli, hogy a ro, en, fr, es és pt saját szabálycsomaggal rendelkezik, a de és az it pedig minimálissal.
- Magyar: csak felület, egyelőre helyesírás-ellenőrzés és szabályok nélkül (a dokumentáció nyíltan közli).
- Bemutatóoldal hozzáadva.
- A licencsor frissítve: „Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)”.

### Javítva
- Motor: négyzetes időigényű tokenizáló hosszú sorozatokon (4,7 s -> 47 ms), katasztrofális visszalépés a SENTENCE_CAPITAL és a RO_VIRGULA_DAR szabályban, átfedések feloldása O(n^2) időben, bekezdésenkénti találati korlát, bináris keresés a védett tartományokban.
- Motor: az eredmény-gyorsítótár kulcsa mostantól a teljes személyes szótár.
- Bővítmény: a sérült tárolt beállítások megtisztításra kerülnek; a nem biztonságos/ReDoS felhasználói regex-szabályokat elutasítja; a szótárimport tűri az ismeretlen kódolásokat (cp1250 stb.).
- Felület: olasz, portugál, német és magyar hozzáadva (8 nyelv), lokalizált bővítménynév/-leírás (_locales).
- Ismert hiányosságok: a kártya/panel csak billentyűzettel történő navigációja, IME, újrapozícionálás egymásba ágyazott görgethető területeken, néhány aria-szöveg még nem lokalizált; a magyarnak még nincs helyesírás-ellenőrzése.

## 0.2.0 — 2026-11-18
- ro: 11 új szabály (klitikumok, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y”, megszólító eset, összetett szavak).
- pt: szabályok; de és it: szabálycsomagok (a felhasználó által importált szótár).
- Safari build-célpont (nincs tesztelve) és macOS-munkafolyamat.

## 0.1.0 — 2026-11-18
- Clean-room motor: saját Hunspell-elemző, javaslatok, nyelvfelismerés bekezdésenként.
- Nyelvek: ro, en (US/GB), fr, es, pt (helyesírás); saját szabályok a ro, en, fr, es nyelvhez.
- Ékezetek helyreállítása (ro/fr/es/pt) és „Mindent javít”.
- MV3 bővítmény: textarea, input, contenteditable; felugró ablak, beállítások, Szövegstúdió.
- Személyes szótár, saját szabályok (regex), Hunspell-szótárak importja, opcionális helyi átfogalmazás.
