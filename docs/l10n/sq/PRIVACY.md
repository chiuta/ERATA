# ERATA — Privatësia

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · **Shqip** · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versioni: 0.5.2 · Përditësuar së fundi: 26 dhjetor 2026

**Teksti juaj nuk e lë kurrë pajisjen tuaj.** ERATA nuk ka server, as llogari, as telemetri dhe as analitikë.

## Çfarë bën shtesa me tekstin tuaj
- I gjithë kontrolli (drejtshkrimi, gramatika, pikësimi, tipografia, dallimi i gjuhës) kryhet **lokalisht**, brenda shtesës. Teksti i fushës ku shkruani lexohet në faqet ku funksionon zgjerimi dhe i jepet vetëm skriptit të vetë zgjerimit në sfond përmes mesazheve të zgjerimeve të shfletuesit; nuk dërgohet kurrë nëpër rrjet.
- Fjalorët për të gjitha gjuhët e mbështetura janë skedarë që vijnë brenda shtesës. Ata ngarkohen nga paketa e shtesës kur një gjuhë përdoret për herë të parë; nuk shkarkohet asgjë.
- Zgjerimi **nuk kërkon asnjë leje rrjeti ose hosti** gjatë instalimit; e vetmja leje që mund të përdorë rrjetin është ajo opsionale, vetëm për localhost, e përshkruar më poshtë. Faqet e tij janë të mbyllura me një politikë sigurie të përmbajtjes që nuk lejon skripte, kuadro ose të dhëna të largëta, përveç listës së versioneve nga `api.github.com` (shih më poshtë). Një auditim i automatizuar i regjistrit të rrjetit në Chromium nuk regjistroi asnjë kërkesë të jashtme nga zgjerimi, dhe ndërtimi dështon nëse kodi përmban çdo thirrje tjetër rrjeti, eval ose injektim HTML.
- Lejet: `storage` dhe `activeTab`, plus një skript përmbajtjeje në çdo faqe dhe kornizë (`<all_urls>`); shfletuesit e përshkruajnë këtë si qasje te të dhënat tuaja në të gjitha faqet e internetit. Skripti reagon vetëm ndaj fushave të tekstit të redaktueshme dhe ia kalon tekstin procesit të vetë zgjerimit në sfond, kurrë një faqeje interneti apo një serveri të largët (shihni përjashtimin më poshtë).

## Përjashtimi i vetëm opsional
- „Rishkruaj me një model lokal” është **i çaktivizuar si parazgjedhje**. Nëse e aktivizoni, një fjali që zgjidhni ju mund të dërgohet te një pikë fundore në `localhost` / `127.0.0.1` që e konfiguroni vetë. Leja kërkohet vetëm kur e aktivizoni veçorinë dhe nuk lejohet asnjë host tjetër: pranohen vetëm adresa të thjeshta http në `localhost` / `127.0.0.1`, pa kredenciale në adresë, dhe çdo ridrejtim drejt një adrese tjetër refuzohet.

## Kontrolli i versionit që e nisni ju
- Dritarja popup ka butonin «Kontrollo për version të ri». Vetëm kur e shtypni, shtesa i kërkon `api.github.com` listën publike të publikimeve të ERATA (ose etiketat, nëse nuk ka publikime). GitHub atëherë sheh adresën tuaj IP dhe kokat e zakonshme të kërkesës së shfletuesit; nuk dërgohet asnjë tekst, cilësim, fjalor apo cookie, asgjë nuk shkarkohet ose instalohet dhe përgjigjja nuk ruhet.

## Çfarë ruhet dhe ku
- Cilësimet, fjalori juaj personal, rregullat tuaja dhe çdo fjalor që importoni mbahen në `storage.local` dhe IndexedDB të shfletuesit, vetëm në këtë pajisje.
- Asgjë nuk sinkronizohet me ndonjë llogari dhe asgjë nuk ndahet me autorin.

## Fusha që nuk kontrollohen kurrë
- Fushat e fjalëkalimit, e-mailit, kartës së pagesës, kodit njëpërdorimsh, adresës dhe fusha të ngjashme identiteti (të njohura nga lloji, sugjerimet e plotësimit automatik dhe emrat me fjalë të plota), si dhe çdo fushë e shënuar me `data-erata="off"`, shpërfillen.
- Një fushë që ka qenë ndonjëherë e llojit `password` mbetet e përjashtuar, edhe pas përdorimit të çelësit „shfaq fjalëkalimin”.

## Ndryshime ndërmjet versioneve
- 0.5.2 (2026-12-26): butoni «Kontrollo për version të ri» te dritarja popup; lidhet me `api.github.com` vetëm kur e shtypni.
- 0.5.0 (2026-11-28): fjalorët për të 27 gjuhët janë të përfshirë; ata janë skedarë lokalë dhe nuk shtojnë asnjë mbledhje të dhënash.
- 0.4.0 (2026-11-27): auditim i regjistrit të rrjetit; trajtim më i rreptë i fushave të fjalëkalimit.
- 0.3.0 (2026-11-18): asnjë ndryshim në trajtimin e të dhënave.

## Kontakt
Pyetje dhe raportime: https://github.com/chiuta/ERATA/issues
