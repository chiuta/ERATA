# ERATA pe Safari (netestat)

[English](../../SAFARI.md) · **Română** · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Versiune: 0.5.0 · Ultima actualizare: 28 noiembrie 2026

**Avertisment:** varianta pentru Safari nu a fost testată de autor. Necesită macOS și Xcode.

## Construire
1. Construiește extensia: `npm ci && npm run dicts && npm run build`. Rezultatul se află în `dist/safari`.
2. Convertește-l într-un proiect Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Deschide proiectul Xcode generat și alege o echipă de semnare (un cont Apple Developer pentru distribuire; „Sign to Run Locally” pentru uz personal).
4. Rulează aplicația, apoi deschide Safari → Settings → Extensions (Configurări → Extensii), activează ERATA și acordă-i acces la site-uri web.
5. Pentru dezvoltare: Safari → Develop → „Allow Unsigned Extensions” (Permite extensii nesemnate).

## Limitări posibile
- Scurtăturile de tastatură (`commands`) pot fi ignorate; folosește în schimb fereastra popup.
- `optional_permissions` pentru reformularea locală (localhost) s-ar putea să nu fie acceptate.
- Service workerul sau pagina de fundal pot fi oprite mai agresiv; dicționarele sunt reîncărcate la nevoie.
- Neverificate: sublinierile în `contenteditable` și importul de dicționare (IndexedDB).
