# Regjistri i ndryshimeve

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · **Shqip** · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Versioni: 0.5.2 · Përditësuar së fundi: 26 dhjetor 2026

## 0.5.2 — 2026-12-26
### Shtuar
- Butoni **«Kontrollo për version të ri»** te dritarja popup, në të 27 gjuhët e ndërfaqes. Vetëm kur shtypet, i kërkon `api.github.com` listën e publikimeve dhe tregon nëse ka një më të ri; asgjë nuk shkarkohet ose instalohet. GitHub atëherë sheh adresën tuaj IP. Politika e sigurisë së përmbajtjes tani lejon edhe lidhje me `api.github.com`, dhe me asnjë adresë tjetër të jashtme; asnjë leje e re.

## 0.5.1 — 2026-11-28
### Ndryshuar
- **Auditim sigurie.** Mesazhimi mes skriptit të faqes dhe skriptit në sfond është i kufizuar; një politikë sigurie e përmbajtjes mbyll faqet e zgjerimit (pa skripte, kuadro ose të dhëna të largëta); rishkrimi opsional me model lokal pranon vetëm adresa të thjeshta http `localhost` / `127.0.0.1`, pa kredenciale, dhe refuzon ridrejtimet; ndërtimi është i riprodhueshëm dhe dështon te çdo thirrje tjetër rrjeti, eval ose injektim HTML; `LICENSE` dhe `NOTICE` janë në paketë; veprimet e CI janë të fiksuara te SHA-të e commit-eve.
- **Licencat e fjalorëve.** Për çdo fjalor jepen njoftimet e licencës; bullgarishtja shpërndahet tani nën GPL-2.0 (rishikimi i fiksuar i burimit përmban vetëm atë tekst; licenca e trefishtë vërtetohet vetëm nga metadatat e npm) dhe hyn në listën «vetëm GPL»; për kroatishten, README shënon se versioni i LGPL-së nuk është caktuar në burim.

### Rregulluar
- **Dokumentacioni, përkthimet dhe faqja:** komanda e instalimit për Safari (`dist/safari`), pohime të vjetruara ose të paverifikuara në krahasime, madhësi dhe versione, një rresht kërkesash, korrigjime të alfabeteve të përziera dhe të terminologjisë në ndërfaqe dhe README, një tekst privatësie në përputhje me lejet reale, meta-etiketat e faqes, shtrirja nga e djathta në të majtë dhe tejmbushja në ekrane të vogla.
- Korrigjime të ndryshme nga auditimet e motorit dhe të zgjerimit.

## 0.5.0 — 2026-11-28
### Shtuar
- **27 gjuhë**: esperantoja dhe latinishtja i bashkohen 25 gjuhëve të 0.4.0 (ndërfaqja, README, faqja e prezantimit, paketat e rregullave, fjalorët). Përkthimet e tyre janë përkthime automatike që nuk janë shqyrtuar ende nga folës amtarë (besueshmëria më e ulët: latinishtja, plus rue, rmy, crh, yi; e moderuar: hy, sq).
- **Fjalorë Hunspell të përfshirë për të 27 gjuhët** (30 skedarë fjalori: en-GB, pt-PT dhe serbishtja me shkronja latine janë variante). Më parë ishin të përfshirë vetëm ro, en, fr, es dhe pt. Çdo fjalor ruan licencën e vet, të listuar me versionin, datën e burimit dhe SHA-256 te `dict/LICENSES.md` dhe `dict/meta.json`; disa janë vetëm GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) dhe shpërndahen nën GPL, jo nën MIT.
- **Lista të pjesshme fjalësh** të ndërtuara nga projekti nga burime të lira për tatarishten e Krimesë, rusinishten dhe romanishten (mbulim rreth 92–94% i tekstit të të njëjtit fushë, 44–67% i tekstit teknik). Kontrolli drejtshkrimor me to është **i çaktivizuar si parazgjedhje**; një opsion e aktivizon dhe tregon vetëm sugjerime diskrete.
- Paketa rregullash të veta për të 27 gjuhët (rreth 270 objekte rregullash specifike për gjuhën plus 12 të përbashkëta dhe 2 kontrolle stili); paketat e gjermanishtes dhe italishtes u rritën nga një grusht në 13 dhe 11 rregulla. Regjistri gjenerohet me `npm run rules`.
- **Importim fjalori nga një ZIP** (`.zip`, `.oxt`, `.xpi`) që përmban saktësisht një `.aff` dhe një `.dic`, përveç çiftit të skedarëve; lexohet nga një lexues minimal ZIP i integruar, asgjë nuk shkruhet në disk.
- Zbulimi i gjuhës u zgjerua në të 27 gjuhët, me një set vlerësimi fragmentesh të shkurtra.
- Dokumentacioni u rifreskua: tabela e README e gjeneruar nga `dict/meta.json`, `docs/COMPARISON.md` u përditësua, shiritat e gjuhëve në çdo dokument të përkthyer (`node scripts/doc-bars.mjs`).

### Ndryshuar
- Fjalorët ngarkohen me vonesë, në përdorimin e parë të një gjuhe, dhe në memorie mbeten më së shumti katër (LRU, me mbrojtje për ata të përdorur së fundi dhe kufi të ngurtë), kështu që një dokument në disa gjuhë nuk i ringarkon në çdo paragraf. Paketa u rrit nga rreth 3 MB në rreth 37 MB të ngjeshur.
- Motori Hunspell: hyrjet homonime ruajnë flamujt e tyre, kombinimet parashtesë plus prapashtesë, cirkumfikset, përbërjet në kohë polinomiale, shkronjat e mëdha greke pa tonos, prapashtesat turkike me apostrof, makronet opsionale në latinisht, drejtshkrimet ekuivalente të jidishes.

### Rregulluar
- Një rregull gjuhësor që propozon një zëvendësim për të njëjtin interval tani ka përparësi mbi alarmin e përgjithshëm drejtshkrimor; një ndryshim vetëm i shkronjave të mëdha nuk ofrohet më si korrigjim i sigurt (kurrë në gjermanisht, ku shkronjat e mëdha dallojnë emrat).
- Drejtshkrimi kontrollon vetëm fjalët e shkruara me alfabetin e gjuhës së paragrafit; përbërjet me vizë lidhëse raportojnë vetëm pjesët e panjohura.
- Rregullat: u rregulluan pozitivet e rreme dhe negativet e rreme në disa rregulla të përbashkëta dhe në rregullat e gjermanishtes e italishtes.

### Boshllëqe të njohura
- Të gjitha përkthimet e ndërfaqes dhe të dokumenteve janë përkthime automatike të pashqyrtuara; mbizotëron teksti anglisht.
- Setet e vlerësimit i ka shkruar autori; nuk ka standard krahasimi të pavarur. Paketat e rregullave janë të vogla në shumicën e gjuhëve.
- Firefox kontrollohet me linter, nuk ekzekutohet; Safari i patestuar. Listat e pjesshme të fjalëve prodhojnë më shumë alarme të rreme kur aktivizohen.

## 0.4.1 — 2026-11-28
### Rregulluar
- Nënvizimet dhe karta e kalimit të miut ishin zhvendosur me mbushjen e fushës te elementet `<input>` në Chrome 159, i cili për fushat e hyrjes raporton kutinë e përmbajtjes (jo kutinë me mbushje) përmes `clientLeft`/`clientWidth`. Kutia e fushës tani nxirret në një mënyrë që punon me të dy sjelljet. U gjet duke ekzekutuar auditimin Chromium në një shfletues më të ri në CI.
- Suita e testeve: zbutja e skajeve të tekstit me nënpiksel (LCD) linte skaje të kuqërremta që kontrollet e pikselëve i numëronin si nënvizime te ekzekutuesi i CI; auditimi tani e çaktivizon dhe është sërish bllokues në CI. Pamjet e ekranit të dështimeve dhe diagnostikimet e gjeometrisë ruhen.

## 0.4.0 — 2026-11-27
### Shtuar
- Ndërfaqja, README dhe faqja e prezantimit në **25 gjuhë**: 8 bazë plus gjuhët e pakicave kombëtare të Rumanisë (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). 17 të reja janë përkthime automatike që nuk janë shqyrtuar ende nga folës amtarë (besueshmëria më e ulët: rue, rmy, crh, yi; e moderuar: hy, sq). Meta të dhënat e dyqaneve (`_locales`) vetëm për vendndodhjet gjuhësore që i pranojnë dyqanet e shfletuesve. Jidishja vendoset nga e djathta në të majtë.
- Qasje me tastierë: `Alt+Shift+Space` hap sugjerimet te kursori, `Alt+Shift+M` hap menynë e fushës; kurth fokusi, Esc, rikthim i fokusit, etiketa ARIA të lokalizuara.
- `npm run eval`: precizion/mbulim/F1 për gjuhë dhe për rregull në një set të etiketuar të shkruar nga autori (jo i pavarur), alarme të rreme për 1000 fjalë në korpuse të sakta të shkruara nga autori, shkalla e zbulimit të gjuhës.
- Faqja e prezantimit tani montohet nga `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); tekstet e ndërfaqes ndodhen te `extension/i18n/*.js`.

### Rregulluar (auditimi i dytë kundërshtar)
- Motori: kohë kuadratike në hyrje 1 MB (ndarja e fjalive, shikimi përreth fjalëve, RO_SA): nga mbi 120 s në nën 4 s; buxhet i ngurtë kohe.
- Hunspell: sythe e pafundme te `REP ^`/`$`, përbërje eksponenciale, sugjerime të ngadalta frënge (~1.2 s në ~0.2 s); fjalorët e dëmtuar/BOM/CRLF/UTF-16/me kodim të vjetër ngarkohen me paralajmërime në vend që të hedhin përjashtim.
- Rregullat: pozitive/negative të rreme te EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; emrat e përveçëm dhe citimet në gjuhë të huaj nuk ngrenë më alarme drejtshkrimore; tre raste jo-idempotente të `fixAll`.
- Zbulimi i gjuhës në fragmente të shkurtra (3–50 fjalë): nga 76.9% në 97.5% në setin e autorit.
- Memoria e fshehtë: përplasje nënshkrimesh, rezultate të vjetruara pas çvlerësimit, helmim nga një fjalor me defekt; opsionet pastrohen; rregullat e pasigurta (ReDoS) të përdoruesit refuzohen në motor dhe në zgjerim, me një mesazh të lokalizuar.
- Zgjerimi: ndërfaqe e padukshme nën `<dialog>` modal/popover/ekran të plotë (tani në shtresën e sipërme); nënvizime që mungonin nën CSP të rreptë; gjeometri e gabuar nën transformime CSS, zmadhim, tekst vertikal, RTL dhe kontejnerë rrëshqitjeje të prerë; kompozimi IME, zhbërja vendase dhe përzgjedhja mbrohen; service worker i fjetur/jetim trajtohet (riprovim, distinktivi "lidhja u humb").
- Privatësia: një fushë fjalëkalimi e kaluar në tekst ("shfaq fjalëkalimin") mbetet e përjashtuar; zbulimi i fushave të ndjeshme përdor `type`/`autocomplete`/`inputmode` në vend të një shprehjeje të gjerë të emrit; regjistri i rrjetit tregon 0 kërkesa të jashtme nga zgjerimi.
- Aksesueshmëria: paletë me kontrast AA, rregullime forced-colors, gjendja "Duke kontrolluar…".

### Boshllëqe të njohura
- Mesazhet e motorit (shpjegimet e rregullave) lokalizohen vetëm në gjuhën e kontrolluar/anglisht, jo në 25 gjuhët e ndërfaqes.
- Setet e vlerësimit i ka shkruar autori; nuk ka standard krahasimi të pavarur. Nuk ka kontroll drejtshkrimor për hungarishten apo gjuhë të tjera pakicash: përkthimi i ndërfaqes nuk shton fjalor.
- Firefox kontrollohet me linter, nuk ekzekutohet; Safari i patestuar. Contenteditable i rrotulluar nuk ka nënvizime; iframe-t e vegjël e presin kartën.

## 0.3.0 — 2026-11-18
- Auditim kundërshtar i motorit, rregullave dhe zgjerimit.
- U shtua `docs/COMPARISON.md`: një krahasim kundërshtar, me burime, me alternativat (faktet e pa verifikuara janë shënuar).
- Ndërfaqja e disponueshme në 8 gjuhë: ro, en, fr, it, es, pt, de, hu.
- Dokumentacion në 8 gjuhë (README.md plus README.ro/fr/it/es/pt/de/hu.md); README tani thotë me saktësi se ro, en, fr, es dhe pt kanë paketa rregullash të dedikuara, ndërsa de dhe it minimale.
- Hungarisht: vetëm ndërfaqja, ende pa kontroll drejtshkrimor dhe pa rregulla (thuhet hapur në dokumentacion).
- U shtua një faqe prezantimi.
- Rreshti i licencës u përditësua në "Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)".

### Rregulluar
- Motori: tokenizues kuadratik në vargje të gjata (4.7 s -> 47 ms), backtracking katastrofik te SENTENCE_CAPITAL dhe RO_VIRGULA_DAR, zgjidhje e mbivendosjeve O(n^2), kufi përputhjesh për paragraf, kërkim binar në intervalet e mbrojtura.
- Motori: memoria e fshehtë e rezultateve tani çelësohet me gjithë fjalorin personal.
- Zgjerimi: cilësimet e ruajtura të dëmtuara pastrohen; rregullat regex të pasigurta/ReDoS të përdoruesit refuzohen; importimi i fjalorit toleron kodime të panjohura (cp1250 etj.).
- UI: u shtuan italishtja, portugalishtja, gjermanishtja dhe hungarishtja (8 gjuhë), emër/përshkrim i lokalizuar i zgjerimit (_locales).
- Boshllëqe të njohura: lundrim vetëm me tastierë i kartës/panelit, IME, riposicionim në rrëshqitje të futur, disa vargje aria ende të palokalizuara; hungarishtja nuk ka ende kontroll drejtshkrimor.

## 0.2.0 — 2026-11-18
- ro: 11 rregulla të reja (klitikët, iar/i-ar, ia/ea, a/ai/am, niciun, "nu X, ci Y", zanorja, përbërjet).
- pt: rregulla; de dhe it: paketa rregullash (fjalor i importuar nga përdoruesi).
- Objektiv ndërtimi për Safari (i patestuar) dhe workflow për macOS.

## 0.1.0 — 2026-11-18
- Motor clean-room: parser Hunspell i vetin, sugjerime, zbulim gjuhe për paragraf.
- Gjuhët: ro, en (US/GB), fr, es, pt (drejtshkrim); rregulla të dedikuara për ro, en, fr, es.
- Rikthim i diakritikëve (ro/fr/es/pt) dhe "Korrigjo të gjitha".
- Zgjerim MV3: textarea, input, contenteditable; popup, cilësime, Studio e tekstit.
- Fjalor personal, rregulla të veta (regex), importim fjalorësh Hunspell, riformulim lokal opsional.
