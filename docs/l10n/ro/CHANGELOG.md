# Jurnal de modificări

[English](../../../CHANGELOG.md) · **Română** · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Versiune: 0.5.2 · Ultima actualizare: 26 decembrie 2026

## 0.5.2 — 2026-12-26
### Adăugat
- Butonul **„Caută versiune nouă”** în fereastra popup, în toate cele 27 de limbi ale interfeței. Numai la apăsare cere de la `api.github.com` lista versiunilor publicate și spune dacă există una mai nouă; nu descarcă și nu instalează nimic. GitHub vede atunci adresa ta IP. Politica de securitate a conținutului permite acum și conexiuni la `api.github.com` și la nicio altă adresă externă; nicio permisiune nouă.

## 0.5.1 — 2026-11-28
### Schimbat
- **Audit de securitate.** Mesageria dintre scriptul paginii și scriptul de fundal este restricționată; o politică de securitate a conținutului blochează paginile extensiei (fără script, cadru sau date de la distanță); reformularea opțională cu model local acceptă doar adrese http simple `localhost` / `127.0.0.1`, fără date de autentificare, și refuză redirecționările; build-ul este reproductibil și eșuează la orice alt apel de rețea, eval sau injectare de HTML; `LICENSE` și `NOTICE` sunt incluse în pachet; acțiunile CI sunt fixate pe SHA-uri de commit.
- **Licențele dicționarelor.** Pentru fiecare dicționar sunt livrate notificările de licență; bulgara este acum redistribuită sub GPL-2.0 (revizia fixată din amonte conține doar acel text; licența triplă este atestată doar de metadatele npm) și intră în lista „numai GPL”; pentru croată, README-ul notează că versiunea LGPL nu este specificată în amonte.

### Remediat
- **Documentație, traduceri și site:** comanda de instalare pentru Safari (`dist/safari`), afirmații vechi sau neverificate din comparații, dimensiuni și versiuni, o linie de cerințe, corecturi de alfabete amestecate și de terminologie în interfață și README-uri, un text de confidențialitate conform cu permisiunile reale, metaetichete ale site-ului, aspect de la dreapta la stânga și depășire pe ecrane mici.
- Remedieri diverse din auditurile motorului și ale extensiei.

## 0.5.0 — 2026-11-28
### Adăugat
- **27 de limbi**: esperanto și latina se alătură celor 25 din 0.4.0 (interfață, README, pagina de prezentare, pachete de reguli, dicționare). Traducerile lor sunt traduceri automate încă nerevizuite de vorbitori nativi (încredere cea mai scăzută: latina, plus rue, rmy, crh, yi; moderată: hy, sq).
- **Dicționare Hunspell incluse pentru toate cele 27 de limbi** (30 de fișiere de dicționar: en-GB, pt-PT și sârba cu alfabet latin sunt variante). Înainte erau incluse doar ro, en, fr, es și pt. Fiecare dicționar își păstrează propria licență, listată cu versiunea, data originalului și SHA-256 în `dict/LICENSES.md` și `dict/meta.json`; mai multe sunt exclusiv GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) și se distribuie sub GPL, nu sub MIT.
- **Liste parțiale de cuvinte** construite de proiect din surse libere pentru tătara crimeeană, rusină și romani (acoperire de circa 92–94% dintr-un text din același domeniu, 44–67% dintr-un text tehnic). Ortografia cu ele este **dezactivată implicit**; o opțiune o activează și arată doar indicii discrete.
- Pachete proprii de reguli pentru toate cele 27 de limbi (circa 270 de obiecte de regulă specifice limbilor, plus 12 reguli comune și 2 verificări de stil); pachetele pentru germană și italiană au crescut de la o mână de reguli la 13, respectiv 11. Registru generat de `npm run rules`.
- **Import de dicționar dintr-un ZIP** (`.zip`, `.oxt`, `.xpi`) care conține exact un `.aff` și un `.dic`, pe lângă perechea de fișiere; citit de un cititor ZIP minimal încorporat, nu se scrie nimic pe disc.
- Detectarea limbii extinsă la toate cele 27 de limbi, cu un set de evaluare de fragmente scurte.
- Documentație reîmprospătată: tabelul din README generat din `dict/meta.json`, `docs/COMPARISON.md` adus la zi, bare de limbi pe fiecare document tradus (`node scripts/doc-bars.mjs`).

### Schimbat
- Dicționarele se încarcă leneș, la prima utilizare a unei limbi, și cel mult patru rămân în memorie (LRU, cu o protecție pentru cele folosite recent și o limită fermă), astfel încât un document în mai multe limbi nu le reîncarcă la fiecare paragraf. Pachetul a crescut de la circa 3 MB la circa 37 MB comprimat.
- Motorul Hunspell: intrările omonime își păstrează propriile fanioane, combinații de prefix plus sufix, circumfixe, compuse în timp polinomial, majuscule grecești fără tonos, sufixe cu apostrof din limbile turcice, macroni opționali în latină, ortografii idiș echivalente.

### Remediat
- O regulă de limbă care propune o înlocuire pentru același interval are acum prioritate față de alarma ortografică generică; o schimbare doar de majuscule nu mai este oferită ca o corectură sigură (niciodată în germană, unde majusculele disting substantivele).
- Ortografia verifică doar cuvintele scrise într-un alfabet al limbii paragrafului; compusele cu cratimă raportează doar părțile necunoscute.
- Reguli: fals pozitive și fals negative remediate în mai multe reguli comune și în cele pentru germană și italiană.

### Lacune cunoscute
- Toate traducerile interfeței și ale documentelor sunt traduceri automate nerevizuite; textul englez prevalează.
- Seturile de evaluare sunt scrise de autor; nu există un benchmark independent. Pachetele de reguli sunt mici în majoritatea limbilor.
- Firefox este verificat cu lint, nu rulat; Safari este netestat. Listele parțiale de cuvinte produc mai multe alarme false când sunt activate.

## 0.4.1 — 2026-11-28
### Remediat
- Sublinierile și cardul la trecerea cursorului erau deplasate cu padding-ul câmpului în elementele `<input>` pe Chrome 159, care raportează caseta de conținut (nu caseta de padding) prin `clientLeft`/`clientWidth` pentru câmpurile de intrare. Caseta câmpului este acum dedusă într-un mod care funcționează cu ambele comportamente. Descoperit rulând auditul Chromium pe un browser mai nou în CI.
- Suita de teste: antialiasing-ul subpixel (LCD) al textului lăsa franjuri roșiatice pe care verificările de pixeli le numărau drept subliniere pe runner-ul CI; auditul îl dezactivează acum și este din nou blocant în CI. Capturile de ecran ale eșecurilor și diagnosticele de geometrie sunt păstrate.

## 0.4.0 — 2026-11-27
### Adăugat
- Interfață, README și pagină de prezentare în **25 de limbi**: cele 8 de bază plus limbile minorităților naționale din România (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Cele 17 noi sunt traduceri automate încă nerevizuite de vorbitori nativi (încredere cea mai scăzută: rue, rmy, crh, yi; moderată: hy, sq). Metadate pentru magazin (`_locales`) doar pentru localizările acceptate de magazinele browserelor. Idișul este așezat de la dreapta la stânga.
- Acces de la tastatură: `Alt+Shift+Space` deschide sugestiile la cursor, `Alt+Shift+M` deschide meniul câmpului; capcană de focus, Esc, restaurarea focusului, etichete ARIA localizate.
- `npm run eval`: precizie/recall/F1 pe limbă și pe regulă pe un set etichetat scris de autor (nu independent), alarme false la 1000 de cuvinte pe corpusuri corecte scrise de autor, rata de detectare a limbii.
- Pagina de prezentare este acum asamblată din `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); șirurile interfeței se află în `extension/i18n/*.js`.

### Remediat (al doilea audit adversarial)
- Motor: timp pătratic pe intrări de 1 MB (împărțirea în propoziții, privirea în jurul cuvintelor, RO_SA): de la peste 120 s la sub 4 s; buget de timp ferm.
- Hunspell: buclă infinită la `REP ^`/`$`, compuse exponențiale, sugestii franceze lente (~1,2 s la ~0,2 s); dicționarele malformate/cu BOM/CRLF/UTF-16/cu codare veche se încarcă cu avertismente în loc să arunce o excepție.
- Reguli: fals pozitive/negative în EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; numele proprii și citatele străine nu mai declanșează alarme ortografice; trei cazuri `fixAll` neidempotente.
- Detectarea limbii pe fragmente scurte (3–50 de cuvinte): de la 76,9% la 97,5% pe setul autorului.
- Cache: coliziuni de semnături, rezultate învechite după invalidare, otrăvire de către un dicționar defect; opțiuni igienizate; reguli utilizator nesigure (ReDoS) respinse în motor și în extensie, cu un mesaj localizat.
- Extensie: interfață invizibilă sub `<dialog>` modal/popover/ecran complet (acum în stratul superior); subliniere lipsă sub CSP strict; geometrie greșită sub transformări CSS, zoom, text vertical, RTL și containere cu derulare tăiate; compoziția IME, anularea nativă și selecția protejate; service worker adormit/orfan tratat (reîncercare, insignă „conexiune pierdută”).
- Confidențialitate: un câmp de parolă comutat pe text („arată parola”) rămâne exclus; detectarea câmpurilor sensibile folosește `type`/`autocomplete`/`inputmode` în loc de o expresie regulată largă pe nume; jurnalul de rețea arată 0 cereri externe din extensie.
- Accesibilitate: paletă de contrast AA, remedieri pentru modul de culori forțate, starea „Se verifică…”.

### Lacune cunoscute
- Mesajele motorului (explicațiile regulilor) sunt localizate doar în limba verificată/engleză, nu în cele 25 de limbi ale interfeței.
- Seturile de evaluare sunt scrise de autor; nu există un benchmark independent. Nu există verificare ortografică pentru maghiară sau alte limbi minoritare: traducerea interfeței nu adaugă niciun dicționar.
- Firefox este verificat cu lint, nu rulat; Safari este netestat. Un contenteditable rotit nu are subliniere; iframe-urile minuscule taie cardul.

## 0.3.0 — 2026-11-18
- Audit adversarial al motorului, al regulilor și al extensiei.
- Adăugat `docs/COMPARISON.md`: o comparație adversarială, cu surse, cu alternativele (faptele neverificate sunt marcate).
- Interfață disponibilă în 8 limbi: ro, en, fr, it, es, pt, de, hu.
- Documentație în 8 limbi (README.md plus README.ro/fr/it/es/pt/de/hu.md); README-ul precizează acum corect că ro, en, fr, es și pt au pachete de reguli dedicate, iar de și it pachete minimale.
- Maghiară: doar interfață, încă fără verificare ortografică și fără reguli (spus deschis în documentație).
- Adăugată o pagină de prezentare.
- Linia de licență actualizată la „Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)”.

### Remediat
- Motor: tokenizator pătratic pe secvențe lungi (4,7 s -> 47 ms), backtracking catastrofic în SENTENCE_CAPITAL și RO_VIRGULA_DAR, rezolvarea suprapunerilor în O(n^2), plafon de potriviri pe paragraf, căutare binară în intervalele protejate.
- Motor: cache-ul de rezultate este acum indexat pe întregul dicționar personal.
- Extensie: setările stocate corupte sunt igienizate; regulile regex ale utilizatorului nesigure/ReDoS sunt respinse; importul de dicționare tolerează codări necunoscute (cp1250 etc.).
- Interfață: adăugate italiana, portugheza, germana și maghiara (8 limbi), nume/descriere localizate ale extensiei (_locales).
- Lacune cunoscute: navigarea doar de la tastatură în card/panou, IME, repoziționarea în zone de derulare imbricate, câteva șiruri aria încă nelocalizate; maghiara nu are încă verificare ortografică.

## 0.2.0 — 2026-11-18
- ro: 11 reguli noi (clitice, iar/i-ar, ia/ea, a/ai/am, niciun, „nu X, ci Y”, vocativ, compuse).
- pt: reguli; de și it: pachete de reguli (dicționar importat de utilizator).
- Țintă de build Safari (netestată) și workflow macOS.

## 0.1.0 — 2026-11-18
- Motor clean-room: parser Hunspell propriu, sugestii, detecție de limbă pe paragraf.
- Limbi: ro, en (US/GB), fr, es, pt (ortografie); reguli dedicate pentru ro, en, fr, es.
- Restaurare de diacritice (ro/fr/es/pt) și „Corectează tot”.
- Extensie MV3: textarea, input, contenteditable; popup, setări, Studio de text.
- Dicționar personal, reguli proprii (regex), import de dicționare Hunspell, reformulare locală opțională.
