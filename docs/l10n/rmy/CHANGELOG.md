# Istoria e paruvimasqi

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · **Romani** · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Versia: 0.5.2 · Agorutni aktualizacia: 26 dekemvri 2026

## 0.5.2 — 2026-12-26
### Dodime
- Butono **„Rode nevi versija”** ando popup, ande sa e 27 čhiba le interfejsoske. Numa kana apasardol, manglel katar `api.github.com` i lista le versiengi thaj phenel te si jekh nevi; khanči ni fulel thaj ni instalisardol. Atunči GitHub dikhel tumari IP adresa. I politika e siguranca le sadržajiske akana mukel i konekcia ko `api.github.com`, thaj ko nisavo aver avrutno adreso; nane nevo permiso.

## 0.5.1 — 2026-11-28
### Paruvde
- **Audito e sigurimasko.** O mesaji maškar o skripto e pajinako thaj o skripto ando pale si ogrančime; jekh politika e sigurimasko le sadržajiske phandel e pajinen e extensiakere (bi dur skriptengo, okvirengo vaj datumengo); o opcionalno pherdipen e lokalno modelosa lel numa sasto http adresi `localhost` / `127.0.0.1`, bi pačivalipnaskere datumengo, thaj odbijil e preusmerenja; o build si pheravdo-kerdo thaj perel pe sako aver mrežako vičipen, eval vaj HTML ankalipen; `LICENSE` thaj `NOTICE` si ando paketo; e CI akcije si phandade pe SHA e commitengere.
- **Licence e rečnikengere.** Vaš sako rečniko del-pe o sikavipen e licencako; i bulgarska si akana ciridi tela GPL-2.0 (i phandli revizia e jeroskiri ačhol numa kodo lekhipen; e trin licence si dokazime numa katar o npm metadatumi) thaj ela ando lisinbo „numa GPL“; vaš e kroatska o README ramola kaj i verzia LGPL na si phendi ando jeros.

### Rektificime
- **Dokumentacia, rodipa thaj sajt:** i komanda vaš instalacia e Safarisqi (`dist/safari`), phurane vaj na dikhle tvrdenje ande paramoipa, baripa thaj verzie, jekh rig e trubuimatenqi, tikanipa e ramome alfabetenqe thaj e termenengere ando interfejso thaj README, jekh lil e privatnostiko sar e čačipne permisie, meta-etikete e sajtoske, kerdipen katar o desno ando livo thaj ankaljipen pe cikne ekrani.
- Vaze tikanipa katar o audito e motoreskoro thaj e extensiakoro.

## 0.5.0 — 2026-11-28
### Dodime
- **27 čhiba**: Esperanto thaj Latinikani džan ke 25 katar 0.4.0 (interfejs, README, pagina e prezentaciaqi, pakete le regulenqe, lavustika). Lengre tradukcie si mašinake tradukcie so na si hari verificime katar manuša so rodin pe lenqiri dajakiri čhib (maj tsulo pativ: Latinikani, thaj e rue, rmy, crh, yi; mesaki: hy, sq).
- **Hunspell lavustika inkerde andre ande extensia vaš sa e 27 čhiba** (30 fajlura lavustikaqe: en-GB, pt-PT thaj e serbikani latinikani skrisaripen si varijante). Angla, numaj ro, en, fr, es thaj pt sas inkerde andre. Sako lavustik arakhel peski licenca, savi si ramome le versiasa, le datasa katar o upstream thaj le SHA-256 ando `dict/LICENSES.md` thaj ando `dict/meta.json`; nesave si numaj GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) thaj si ulavde tel GPL, na tel MIT.
- **Partiale lista lavengiri** kerde katar o projekto andar free surse vaš tatarikani crh, rusinikani thaj romani čhib (acoperisaripen cca 92–94% katar tekstos katar o isto domeniu, 44–67% katar tehniko tekstos). O ortografia lenqe **si dezaktivisardo implicit**; jekh opcia aktivisarel les thaj sikavel numaj diskrete hinturi.
- Peskere pakete le regulenqe vaš sa e 27 čhiba (cca 270 objekte le regulenqe specifikone čhibakere, ekhetane 12 komune thaj 2 kontroluri vaš o stilo); o paketa vaš nemcikani thaj italijakani bare katar nesave hari kaj 13 thaj 11 reguli. O registru si kerdo prekal `npm run rules`.
- **Importo e lavustikoso katar ZIP** (`.zip`, `.oxt`, `.xpi`) so si les tamam jekh `.aff` thaj jekh `.dic`, ando than e fajlengere parea; sikljol katar jekh minimalo ZIP-sikljaripen inkerdo andre, khanči naj ramome pe disku.
- O arakhipen e čhibakoro baruvardo pe sa e 27 čhiba, le jekhe seturiasa vaš e cikne fragmente vaš evaluacia.
- E dokumentacia aktualizime: e tabela README kerdi katar `dict/meta.json`, `docs/COMPARISON.md` ankerdo ando agorutno stadiu, barete le čhibenqe pe sako traducime dokumentos (`node scripts/doc-bars.mjs`).

### Paruvde
- E lavustika si ladavde lenes, kana e čhib si utilizime e angluni data, thaj ando memoria ačhon maximum štar (LRU, le protekciasa vaš kala so si utilizime nakhelo vaxt thaj jekh phares limita), vaj jekh dokumentos ande but čhiba či ladavel pale e lavustika pe sako paragrafos. O paketo bariľa katar cca 3 MB ke cca 37 MB zipuime.
- O motoro Hunspell: e omonime inkerimata arakhen pende flagurenqe, kombinacie prefiks plus sufiks, cirkumfiksura, komponde ande vaxt polinomialo, bare literi grekone bi tonos, sufiksura turkikane le apostrofosa, opcionale makronura ande latinikani, ortografie ekvivalente yiddish.

### Rektificime
- Jekh regula čhibakiri so propunil jekh anlokuipen pe o isto interval akana nakhavel e generiko alarma le ortografiaqi; jekh paruvipen numaj le bare/cike literenqo na propunisarel pes buteder sar korekcia sigurno (khonikana ando nemcikano, kaj e bare literi diferencierin e substantivura).
- O ortografia kontrolil numaj lava ramome ande jekh skrisaripen le čhibakoro le paragrafosqo; e komponde le trinasa sikaven numaj e partiale na kunoskude.
- Reguli: rektificime fals pozitive thaj fals negative ande nesave komune reguli, thaj ande nemcikane thaj italijakane reguli.

### Kunoskude lipsuri
- Sa e tradukcie le interfejsosqe thaj le dokumentenqe si mašinake tradukcie, na verificime; o anglikano tekstos si primordialo.
- E seturia vaš evaluacia si ramome katar o autoro; naj benchmark nezavisimo. E pakete le regulenqe si cike ande but čhiba.
- Firefox si numaj lintuime, na ispitime; Safari na testuime. E partiale lista lavengiri den buteder fals alarme kana si aktivisarde.

## 0.4.1 — 2026-11-28
### Rektificime
- E suliniba thaj e karta so phirel upral sas muturde le padingosa le kimposqo ande elemente `<input>` pe Chrome 159, savo sikavel prekal `clientLeft`/`clientWidth` vaš input-ura e kutija le kontinutosqi (na e kutija le padingosqi). E kutija le kimposqi akana kerdi pe jekh sistema so kerel buti le duje sikavimasa. Arakhlo prekal o audit Chromium pe jekh maj nevo browseri ando CI.
- Suita le testenqi: o anti-aliasing le tekstosqo sub-pixel (LCD) mukhlas rumeni ive so e kontrolurenqe le pixelenqe sas zumavde sar sulinibe pe runner-i CI; o audit akana nakhavel les thaj si pale blokiribe ando CI. E screenshot-ura le xasarimasqe thaj e diagnostike geometrikane si inkerde.

## 0.4.0 — 2026-11-27
### Dodime
- Interfejs, README thaj pagina e prezentaciaqi ande **25 čhiba**: e 8 baze thaj e čhiba le nacionale minoritatenqe katar Romania (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). E 17 neve si mašinake tradukcie so na si hari verificime katar manuša so rodin pe lenqiri dajakiri čhib (maj tsulo pativ: rue, rmy, crh, yi; mesaki: hy, sq). Metadatele le magazinosqe (`_locales`) numaj vaš e locale so akceptin e magazine le browserenqe. O yiddish si ramome katar o drom ko agor.
- Akcesul katar e klaviatura: `Alt+Shift+Space` putrel e propunimata paše o kursoros, `Alt+Shift+M` putrel o meniu le kimposqo; kapkano le fokusosqo, Esc, restaurarea le fokusosqi, etikete ARIA lokalizime.
- `npm run eval`: precizia/recall/F1 pe sako čhib thaj pe sako regula pe jekh seturi markime ramome katar o autoro (na nezavisimo), fals alarme pe 1000 lava pe korpusura ramome katar o autoro so si thaj korektne, rata le arakhipnastar e čhibakoro.
- E pagina e prezentaciaqi si akana ekhetane kerdi katar `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); e stringurea le UI-sqe bešen ando `extension/i18n/*.js`.

### Rektificime (o dujto audit adversarial)
- Motoro: vaxt kvadratiko pe inputura 1 MB (xurdipen e frazengo, dikhipen angla thaj palal o lav, RO_SA): >120 s tele ke <4 s; buget rigido le vaxtosqo.
- Hunspell: ciklo bi agor pe `REP ^`/`$`, komponde eksponenciale, propunimata fruzikane ngarde (~1,2 s tele ke ~0,2 s); lavustika xasarde/BOM/CRLF/UTF-16/ande kodarimata purane si ladavde le avertismentenqe, na le ekscepciasa.
- Reguli: fals pozitive/negative ande EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; e nava le manušenqe thaj e citate avrenqere na kerena buteder alarme ortografikane; trin kazuri `fixAll` so na si idempotente.
- Arakhipen e čhibakoro pe cikne fragmente (3–50 lava): katar 76,9% ke 97,5% pe o seti le autorosqo.
- Cache: koliziune le semnaturenqe, rezultate purane palal e invalidacia, otravipen prekal jekh lavustik so xasarel; e opcie si kurate; e reguli nesigure (ReDoS) le manušenqe si refuzime ando motoro thaj ando extensia, le mesajosa lokalizime.
- Extensia: UI na dikhelas tel `<dialog>`/popover/ekrano pherdo modalo (akana ando strat le upralo); sulinibe naj tel CSP strikto; geometria falsi tel transformarea CSS, zoom, tekstos vertikalo, RTL thaj kontejnere scroll tršime; kompozicia IME, undo nativo thaj selekcia si protejime; service worker so soj/orfano si tretuime (retry, insigna «konexia xasardi»).
- Konfidencialitate: jekh kimpo le parolaqo paruvdo ando tekstos («sikav e parola») ačhel exkludime; arakhipen e kimpurenqo senzitive use `type`/`autocomplete`/`inputmode` ando than e jekhe regex bare le anavosqo; o network log sikavel 0 mangimata avrune katar e extensia.
- Akcesibilitate: paleta kontrastosqi AA, rektificimata forced-colors, stare «Kontrolil pes…».

### Kunoskude lipsuri
- E mesaje le motorosqe (e eksplikacie le regulenqe) si lokalizime numaj ande čhib kontrolime/anglikani, na ande 25 čhiba le UI-sqe.
- E seturia vaš evaluacia si ramome katar o autoro; naj benchmark nezavisimo. Naj ortografia vaš ungrikani vaj vaš avre čhiba minoritarne: e tradukcia le interfejsosqi na dodel lavustik.
- Firefox si numaj lintuime, na ispitime; Safari na testuime. Jekh contenteditable rotime naj les sulinibe; e iframe-ura cikne kharen e karta.

## 0.3.0 — 2026-11-18
- Audit adversarial le motorosqo, le regulenqo thaj le extensiako.
- Dodino `docs/COMPARISON.md`: jekh paraleli adversariali, le sursa le alternativenqe (e fakturi na verificime si markime).
- Interfejs ando 8 čhiba: ro, en, fr, it, es, pt, de, hu.
- Dokumentacia ande 8 čhiba (README.md ekhetane le README.ro/fr/it/es/pt/de/hu.md); o README phenel akana tamam sar ro, en, fr, es thaj pt si le pakete le regulenqe dedikime thaj de thaj it le minimale.
- Ungrikani: numaj interfejs, bi ortografia thaj bi reguli andar akana (phendo putrimasa ande dokumente).
- Dodi jekh pagina prezentaciaqi.
- E rinda le licencaqi aktualizime ke „Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)”.

### Rektificime
- Motoro: tokenizer kvadratiko pe sekvence lunge (4,7 s -> 47 ms), backtracking katastrofiko ande SENTENCE_CAPITAL thaj RO_VIRGULA_DAR, rezolvipen O(n^2) le suprapuimasqo, limita pe paragrafos vaš e potrivimata, kautarimos binaro ande intervale protejime.
- Motoro: e cache le rezultatenqo si akana le čavi pe sa o lavustik personalo.
- Extensia: e setari xasarde thaj garade si kurate; e reguli regex le manušenqe nesigure/ReDoS si refuzime; o importo le lavustikoso akceptil kodarimata na kunoskude (cp1250 etc.).
- UI: italijakani, portugalikani, nemcikani thaj ungrikani dodine (8 čhiba), anav/deskripcia le extensiako lokalizime (_locales).
- Kunoskude lipsuri: navigacia numaj katar klaviatura pe karta/panel, IME, repozicionarea le scroll-osqo ande aver scroll, nesave stringuri aria na si hari lokalizime; ungrikani naj hari ortografia.

## 0.2.0 — 2026-11-18
- ro: 11 neve reguli (klitike, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y”, vokativo, komponde).
- pt: reguli; de thaj it: pakete le regulenqe (lavustik importime katar o manuš).
- Cilo le build-osqo vaš Safari (na testuime) thaj workflow macOS.

## 0.1.0 — 2026-11-18
- Motoro clean-room: parser Hunspell peskoro, propunimata, arakhipen e čhibakoro pe sako paragrafos.
- Čhiba: ro, en (US/GB), fr, es, pt (ortografia); reguli dedikime vaš ro, en, fr, es.
- Restaurarea le diakritikengi (ro/fr/es/pt) thaj „Rektifikisar sa”.
- Extensia MV3: textarea, input, contenteditable; popup, setari, Studio le tekstosqo.
- Lavustik personalo, peskere reguli (regex), importo le lavustikengo Hunspell, rescrierea lokalo opcionalo.
