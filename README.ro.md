# ERATA — corector offline pentru browser

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versiune: 0.5.2 · Ultima actualizare: 26 decembrie 2026

ERATA este o extensie de browser care verifică ortografia, gramatica, punctuația și tipografia **integral pe dispozitivul dvs.** Fără cont, fără server, fără telemetrie: textul nu părăsește niciodată calculatorul. Este scrisă clean-room (vezi [CLEANROOM.md](CLEANROOM.md)) și publicată sub licență Apache-2.0.

## Funcții
- Funcționează în câmpuri `textarea`, `input` și `contenteditable`, inclusiv în editoare bogate. Sublinierile se desenează într-un strat separat și **nu modifică DOM-ul paginii**.
- **Detecția limbii pe paragraf**, deci pasajele în altă limbă nu produc alarme false.
- **Română în profunzime:** ș/ț cu virgulă în loc de cedilă, „să/sa”, „într-un”, „între 5 și 10”, virgulă înainte de „dar/însă”, luni cu literă mică, pleonasme, clitice și altele.
- **Restaurare de diacritice** (ro, fr, es, pt), doar acolo unde corectura este sigură.
- Marcaje accesibile: tipurile de eroare se deosebesc și prin forma liniei (ondulată, continuă, întreruptă, punctată), nu doar prin culoare.
- Dicționar personal, reguli proprii (regex), activare pe site, import/export de setări, import de orice dicționar Hunspell.
- Pagina Studio de text, „Corectează tot”, indice de lizibilitate, două verificări de stil (propoziții foarte lungi, repetiții apropiate).
- Reformulare opțională cu un model **local** (endpoint compatibil OpenAI, doar pe `localhost`), dezactivată implicit.
- Interfață în 27 de limbi: cele 8 de bază (ro, en, fr, it, es, pt, de, hu), limbile minorităților naționale din România și, nou în 0.5.0, esperanto și latina. Limba interfeței este independentă de limba verificată.

Scurtături: `Alt+Shift+F` corectează tot în câmpul activ, `Alt+Shift+E` activează/dezactivează ERATA pe site-ul curent. Tastatură: Alt+Shift+Spațiu sugestii · Alt+Shift+M meniu · Esc închide.

## Toate opțiunile și funcțiile
Tot ce poți configura sau folosi, într-un singur loc.

- **Categorii de verificare.** Ortografia, gramatica, punctuația, tipografia și stilul pot fi activate sau dezactivate separat.
- **Limbi.** Detecție automată pe paragraf sau limbă forțată pentru un câmp (meniul câmpului, Studioul de text); limbă implicită; varianta englezei: US + GB, doar US sau doar GB.
- **Interfață.** 27 de limbi de interfață, independente de limba verificată; aspect de la dreapta la stânga pentru idiș.
- **Indicii de stil.** Pragul pentru „propoziție lungă” (15–120 de cuvinte, implicit 40) și indicii pentru repetiții apropiate.
- **Dicționar personal și ignorare.** Adaugi un cuvânt, ignori o semnalare, dezactivezi o regulă (o reactivezi din setări), dezactivezi ERATA pe un site; un comutator general pornit/oprit.
- **Reguli proprii.** Reguli regex proprii cu tipar, înlocuire, mesaj și limbă; tiparele nesigure sau prea complexe sunt respinse.
- **Dicționare.** Starea dicționarului fiecărei limbi din cele 27; import de dicționar Hunspell (.aff + .dic sau ZIP/.oxt/.xpi) și ștergerea lui ulterioară; ortografie opțională cu liste parțiale de cuvinte.
- **Corectează tot și diacritice.** „Corectează tot”, restaurarea diacriticelor (ro, fr, es, pt) și pagina Studio de text cu buton de copiere.
- **Rescriere locală.** Dezactivată implicit: numele modelului și un endpoint doar pe localhost; browserul cere permisiunea.
- **În câmp.** Insigna din câmp pornită sau oprită; ascunderea corectorului nativ al browserului; câmpurile marcate `data-erata="off"` sunt ignorate.
- **Copie de siguranță.** Export și import al tuturor setărilor într-un fișier JSON.
- **Scurtături.** Alt+Shift+F corectează tot · Alt+Shift+E pornit/oprit pe acest site · Alt+Shift+Space sugestii · Alt+Shift+M meniu · Esc închide.
- **Accesibilitate.** Marcajele diferă prin forma liniei; interfața urmează tema întunecată, contrastul ridicat, culorile forțate și reducerea animațiilor din sistem; se poate folosi de la tastatură; corecturile sunt anunțate cititoarelor de ecran.

## Limbi suportate — ce există cu adevărat
Din 0.5.0 fiecare dintre cele 27 de limbi are dicționar inclus, dar calitatea, vechimea și licența diferă mult. Tabelul este generat din `dict/meta.json` (sursa adevărului, împreună cu `dict/LICENSES.md`); „Reguli” numără obiectele-regulă specifice limbii.

| Limba | Ortografie | Versiunea dicționarului | Data în amonte | Licența folosită | Calitate | Reguli |
|---|---|---|---|---|---|---|
| English (en) | inclus | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | complet | 5 |
| Română (ro) | inclus | 3.3.10 | 2026-07-27 | MPL-1.1 | complet | 18 |
| Français (fr) | inclus | 7.7 | 2026-07-04 | MPL-2.0 | complet | 5 |
| Italiano (it) | inclus | 5.1.1 | 2022-11-11 | GPL-3.0 | complet | 11 |
| Español (es) | inclus | 2.9 | 2025-02-13 | MPL-1.1 | complet | 3 |
| Português (pt) | inclus | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | complet | 2 |
| Deutsch (de) | inclus | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | complet | 13 |
| Magyar (hu) | inclus | 1.9 | 2025-12-16 | MPL-2.0 | complet | 12 |
| Українська (uk) | inclus | 6.7.5 | 2026-02-25 | MPL-1.1 | complet | 15 |
| Türkçe (tr) | inclus | 1.1.1 | 2023-12-30 | MPL-2.0 | complet | 13 |
| Qırımtatarca (crh) | inclus, dezactivat implicit | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | listă de cuvinte | 6 |
| Русский (ru) | inclus | 1.0.9 | 2026-08-19 | MPL-2.0 | complet | 15 |
| Српски (sr) | inclus | 2019-04 | 2019-04-20 | MPL-2.0 | complet | 13 |
| Slovenčina (sk) | inclus | 2.4.8 | 2024-09-13 | MPL-1.1 | complet | 11 |
| Български (bg) | inclus | 4.x | 2018-06-29 | GPL-2.0 | complet | 14 |
| Hrvatski (hr) | inclus | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | complet | 12 |
| Ελληνικά (el) | inclus | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | complet | 12 |
| ייִדיש (yi) | inclus | 9f537e5 | 2017-05-11 | GPL-3.0 | complet | 6 |
| Čeština (cs) | inclus | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | complet | 13 |
| Polski (pl) | inclus | 20260511 | 2026-06-10 | MPL-1.1 | complet | 11 |
| Հայերեն (hy) | inclus | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | complet | 13 |
| Русиньскый (rue) | inclus, dezactivat implicit | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | listă de cuvinte | 6 |
| Shqip (sq) | inclus | 1.26.11 | 2026-11-06 | GPL-3.0 | complet | 9 |
| Македонски (mk) | inclus | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | complet | 10 |
| Romani (rmy) | inclus, dezactivat implicit | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | listă de cuvinte | 5 |
| Esperanto (eo) | inclus | 2021-04 | 2021-04-11 | GPL-2.0 | complet | 11 |
| Latina (la) | inclus | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | complet | 5 |

- **Calitate.** *Complet* înseamnă un dicționar Hunspell veritabil. *Listă de cuvinte* (crh, rmy, rue) este o listă parțială construită de acest proiect din surse libere: acoperă cam 92–94% din textul din același domeniu, dar doar 44–67% din textul tehnic. Ortografia cu aceste trei este **dezactivată implicit**; dacă o activați în opțiuni, apar doar indicii discrete, cu mai multe alarme false.
- **Licențe.** Dicționarele sunt date ale unor terți, sub propriile licențe, nu sub Apache-2.0. Mai multe sunt doar GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) și sunt livrate sub GPL, nemodificate în afară de transcodarea în UTF-8; unde se oferă mai multe licențe, coloana arată pe cea sub care ERATA le redistribuie. Detalii: [dict/LICENSES.md](dict/LICENSES.md). Pentru hr, fișierul din amonte spune doar „LGPL/SISSL”, deci versiunea LGPL (2.1) nu este specificată acolo.
- **Reguli.** Fiecare limbă primește și 12 reguli comune și 2 verificări de stil. Numerele reprezintă obiecte-regulă (multe grupează mai multe tipare) și nu spun nimic despre corectitudine; româna este cea mai dezvoltată, iar en, es, pt, fr, la și rmy au doar câteva.
- Orice alt dicționar Hunspell poate fi importat ca pereche `.aff` + `.dic` sau ca pachet ZIP/`.oxt`/`.xpi` cu o singură pereche; detectorul de limbă le cunoaște doar pe cele 27 de mai sus. Cel mult patru dicționare rămân în memorie (LRU); pachetul arhivat are cam 37 MB.

## Traduceri
Interfața, acest README și pagina de prezentare există în 27 de limbi. Opt dintre ele (ro, en, fr, it, es, pt, de, hu) sunt limbile de bază ale proiectului; șaptesprezece au fost adăugate în 0.4.0, iar două (esperanto și latina) în 0.5.0. **Traducere automată, încă nerevizuită de un vorbitor nativ. Corecturile sunt binevenite: https://github.com/chiuta/ERATA/issues** Cea mai scăzută încredere: rusina, romani, tătara crimeeană, idișul și latina; medie: armeana și albaneza. Documentele din `docs/l10n/` sunt și ele traduceri automate, iar textul englez are prioritate. Traducerea interfeței nu adaugă verificare ortografică: vezi tabelul de mai sus pentru ce se verifică în realitate.

## Confidențialitate
Toată verificarea se face în interiorul extensiei. Nu există server ERATA, cont, telemetrie sau analitice, iar extensia nu cere permisiuni de rețea. Singura excepție este reformularea locală, opțională și dezactivată implicit, care poate trimite o propoziție către un endpoint de pe `localhost`/`127.0.0.1` ales de dvs. Setările, dicționarul personal și dicționarele importate rămân în `storage.local` și IndexedDB, pe dispozitivul dvs. Câmpurile de parolă, e-mail și card, precum și cele marcate `data-erata="off"`, sunt ignorate. Separat, butonul „Caută versiune nouă” din fereastra popup cere de la `api.github.com` lista versiunilor publicate, doar când îl apăsați: GitHub vede atunci adresa dvs. IP, iar textul dvs. nu este trimis. Detalii: [PRIVACY.md](PRIVACY.md).

## Instalare
Deocamdată ERATA se construiește din sursă.
```bash
npm i && npm run dicts && npm run build
```
- **Cerințe:** browsere bazate pe Chromium (Chrome, Edge, Opera) versiunea 120 sau mai nouă; Firefox 142 sau mai nou; Safari 17 sau mai nou (netestat).
- **Chrome / Edge / Opera:** `chrome://extensions` → Mod dezvoltator → „Încarcă extensia despachetată” → `dist/chrome`.
- **Firefox:** `about:debugging` → „Încarcă un supliment temporar” → `dist/firefox/manifest.json`.
- **Safari (prin Xcode, doar macOS):** `xcrun safari-web-extension-converter dist/safari`, apoi construiți și rulați proiectul Xcode generat. Varianta Safari **nu a fost testată** de autor; vezi [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA nu conține și nu derivă nimic din codul, regulile (XML/Java), datele sau mesajele LanguageTool ori ale altui corector. Parserul Hunspell, regulile, detectorul de limbă și algoritmii de sugestii au fost scrise de la zero, după descrieri publice de format și din cunoștințe generale de gramatică și tipografie. Dicționarele incluse sunt proiecte Hunspell independente, cu licențe proprii ([dict/LICENSES.md](dict/LICENSES.md)). Metodologia completă: [CLEANROOM.md](CLEANROOM.md).

## Comparație cu alternativele (scurtă și onestă)
Varianta completă, cu surse și rezerve: [docs/COMPARISON.md](docs/COMPARISON.md). Datele despre concurenți provin din pagini publice consultate la 2026-11-18; ce e marcat *neverificat* acolo nu este confirmat.

- **LanguageTool, Grammarly, Microsoft Editor:** acoperire gramaticală mult mai largă la limbile mari (LanguageTool publică numere de reguli de ordinul miilor pentru engleză, franceză, germană, spaniolă și portugheză), plus funcții de claritate și reformulare, Google Docs și mobil. Trimit implicit textul către serverele furnizorului. ERATA nu.
- **Harper:** tot complet local și foarte activ, dar numai pentru engleză.
- **Verificatorul ortografic nativ al browserului:** local în modul de bază, doar ortografie, fără gramatică.
- **Vale și LTeX+:** unelte pentru dezvoltatori (editoare, linie de comandă), nu extensii de browser.
- **Unde e utilă ERATA:** extensie locală care combină ortografia cu reguli țintite pentru română, franceză, spaniolă, portugheză și engleză, cu restaurare de diacritice, reguli proprii și dicționare importate. Pentru română, sursele găsite sugerează că soluțiile consacrate sunt relativ slabe (Microsoft Editor: doar ortografie; pagina proiectului LanguageTool nu arată modificări recente ale regulilor pentru română); este o constatare din declarații publice, nu un test comparativ.
- **Unde pierde:** ERATA are cam 270 de obiecte-regulă specifice limbilor, repartizate pe 27 de limbi, plus 12 reguli comune și 2 verificări de stil (o numărătoare aproximativă de obiecte, neauditată), față de miile de reguli per limbă majoră din LanguageTool; majoritatea limbilor adăugate din 0.4.0 au între 5 și 15 reguli și se bazează mai ales pe ortografia din dicționar. Nu există nicio măsurare de precizie/recall pe un corpus independent: seturile de evaluare au fost scrise de autor.

## Limite cunoscute
- Mult mai puține reguli gramaticale decât la corectoarele consacrate; nu există un strat statistic pentru erorile de tip cuvânt real.
- Se verifică doar primele 80 000 de caractere din textul unui câmp; restul rămâne necontrolat.
- Fără Google Docs (editor pe canvas), fără mobil, fără integrare desktop sau în procesoare de text.
- Testele automate rulează doar în Chromium. Firefox trece `web-ext lint`, dar nu a fost rulat într-un browser aici. Safari e netestat.
- Tătara crimeeană, rusina și romani au doar liste parțiale de cuvinte: ortografia este dezactivată implicit și produce mai multe alarme false când e activată. Celelalte dicționare diferă ca vechime și calitate (unele datează din 2017–2019).
- Dicționarele GPL incluse sunt livrate sub propriile licențe, nu sub Apache-2.0. Pachetul are cam 37 MB arhivat (cam 150 MB despachetat), pentru că include 30 de dicționare.
- Traducerile interfeței și ale documentelor sunt traduceri automate nerevizuite, iar seturile de evaluare au fost scrise de autor, deci nu sunt un etalon independent.
- Fără audit independent de accesibilitate.
- Proiectul e nou (primele versiuni din 18 noiembrie 2026): nu are încă utilizatori sau istoric.

## Dezvoltare
Necesită Node.js >= 24.
```bash
npm i            # instalează dependențele
npm run dicts    # copiază dicționarele Hunspell în dict/
npm test         # teste unitare
npm run build    # produce dist/chrome, dist/firefox, dist/safari
```
`npm run pack` creează în plus arhive `.zip`.

## Dicționare incluse și GPL

Codul ERATA este Apache-2.0. Dicționarele ortografice din `dict/` (și `dict-extra/`) sunt **date terțe sub licențele lor proprii, nu Apache-2.0**. Mai multe sunt doar GPL: de, it, cs, bg, mk, eo, la, sq, yi și crh (GPL-2.0 sau GPL-3.0, vezi tabelul de mai sus); rmy și rue sunt agregate care includ părți GPL-2.0-sau-ulterior.

- Dicționarele sunt fișiere de date separate, citite la rulare de codul ERATA (cu un parser propriu, nimic legat static); pachetul este o simplă *agregare* de cod Apache-2.0 și date GPL. Ce licență se aplică fiecărui fișier, cu sursa și versiunea din amonte, este în [`dict/LICENSES.md`](dict/LICENSES.md), [`dict/meta.json`](dict/meta.json) și [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md); textele licențelor și notificările sunt în `dict/licenses/` și `dict-extra/`.
- **Dacă redistribuiți întregul pachet** (extensia, un fork, o oglindă), trebuie să respectați GPL pentru acele dicționare: păstrați textul licenței și notificările de drepturi de autor, indicați că sunt sub GPL și oferiți sursa completă. Pentru aceste fișiere sursa este chiar perechea `.aff`/`.dic` livrată (nemodificată, în afară de transcodarea în UTF-8 acolo unde e menționat); nu ștergeți antetele și dosarele `licenses/`.
- Dacă nu doriți fișiere GPL în distribuția dumneavoastră, eliminați acele dicționare (și intrările lor din `dict/meta.json`) din copia proprie; codul funcționează și fără ele, cu mai puține limbi.
- Dacă această agregare este suficientă sub GPL în jurisdicția dumneavoastră este o chestiune juridică pe care proiectul **nu** a verificat-o cu un jurist; dacă contează pentru dumneavoastră, consultați un avocat.

## Licență
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Vezi [LICENSE](LICENSE). Dicționarele incluse au licențe proprii ([dict/LICENSES.md](dict/LICENSES.md)).

## Sprijin
Dacă ERATA vă este de folos, puteți sprijini dezvoltarea ei: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Calitate și securitate

Raportarea vulnerabilităților: [SECURITY.md](SECURITY.md). Actualizarea dependențelor: Dependabot. Note despre starea testelor (în engleză): [README.md](README.md#quality-and-security).
