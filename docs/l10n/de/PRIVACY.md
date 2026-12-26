# ERATA — Datenschutz

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · **Deutsch** · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Version: 0.5.2 · Zuletzt aktualisiert: 26. Dezember 2026

**Ihr Text verlässt Ihr Gerät nie.** ERATA hat keinen Server, kein Konto, keine Telemetrie und keine Analysefunktionen.

## Was die Erweiterung mit Ihrem Text macht
- Die gesamte Prüfung (Rechtschreibung, Grammatik, Zeichensetzung, Typografie, Spracherkennung) läuft **lokal**, innerhalb der Erweiterung. Der Text des Feldes, in das Sie schreiben, wird auf den Seiten gelesen, auf denen die Erweiterung läuft, und nur über die Erweiterungs-Nachrichtenübermittlung des Browsers an das eigene Hintergrundskript der Erweiterung übergeben; er wird nie über das Netzwerk gesendet.
- Die Wörterbücher für alle unterstützten Sprachen sind Dateien, die mit der Erweiterung ausgeliefert werden. Sie werden aus dem Erweiterungspaket geladen, sobald eine Sprache zum ersten Mal verwendet wird; es wird nichts heruntergeladen.
- Die Erweiterung verlangt bei der Installation **keine Netzwerk- oder Host-Berechtigung**; die einzige netzwerkfähige Berechtigung ist die unten beschriebene optionale, nur für localhost. Ihre Seiten sind durch eine Content-Security-Policy gesperrt, die weder entfernte Skripte noch Frames oder Daten erlaubt, ausgenommen die Versionsliste von `api.github.com` (siehe unten). Ein automatisiertes Netzwerkprotokoll-Audit in Chromium verzeichnete keine externen Anfragen der Erweiterung, und der Build schlägt fehl, wenn der Code einen anderen Netzwerkaufruf, eval oder HTML-Injektion enthält.
- Berechtigungen: `storage` und `activeTab`, dazu ein Inhaltsskript auf jeder Seite und in jedem Frame (`<all_urls>`); Browser beschreiben das als Zugriff auf Ihre Daten auf allen Websites. Das Skript reagiert nur auf bearbeitbare Textfelder und gibt deren Text an den Hintergrundprozess der Erweiterung weiter, nie an eine Website oder einen entfernten Server (siehe die Ausnahme unten).

## Die einzige optionale Ausnahme
- „Mit einem lokalen Modell umformulieren“ ist **standardmäßig ausgeschaltet**. Wenn Sie die Funktion einschalten, kann ein von Ihnen gewählter Satz an einen Endpunkt auf `localhost` / `127.0.0.1` gesendet werden, den Sie selbst konfigurieren. Die Berechtigung wird erst angefordert, wenn Sie die Funktion aktivieren, und kein anderer Host ist zugelassen: nur einfache http-Adressen auf `localhost` / `127.0.0.1`, ohne Zugangsdaten in der Adresse, und eine Weiterleitung auf eine andere Adresse wird abgelehnt.

## Die Versionsprüfung, die Sie selbst starten
- Das Popup hat die Schaltfläche „Nach neuer Version suchen“. Nur wenn Sie sie drücken, fragt die Erweiterung bei `api.github.com` die öffentliche Liste der ERATA-Versionen ab (oder der Tags, falls es keine gibt). GitHub sieht dann Ihre IP-Adresse und die üblichen Anfrage-Header Ihres Browsers; es werden weder Text noch Einstellungen, Wörterbücher oder Cookies gesendet, nichts wird heruntergeladen oder installiert, und die Antwort wird nicht gespeichert.

## Was gespeichert wird und wo
- Einstellungen, Ihr persönliches Wörterbuch, Ihre eigenen Regeln und alle von Ihnen importierten Wörterbücher werden in `storage.local` und IndexedDB des Browsers abgelegt, ausschließlich auf diesem Gerät.
- Nichts wird mit einem Konto synchronisiert und nichts wird mit dem Autor geteilt.

## Felder, die nie geprüft werden
- Passwort-, E-Mail-, Zahlungskarten-, Einmalcode-, Adress- und ähnliche Identitätsfelder (erkannt an Typ, Autocomplete-Hinweisen und ganzen Wörtern im Namen) sowie jedes mit `data-erata="off"` markierte Feld werden ignoriert.
- Ein Feld, das jemals vom Typ `password` war, bleibt ausgeschlossen, auch nach dem Umschalten auf „Passwort anzeigen“.

## Änderungen zwischen den Versionen
- 0.5.2 (2026-12-26): Schaltfläche „Nach neuer Version suchen“ im Popup; sie kontaktiert `api.github.com` nur, wenn Sie sie drücken.
- 0.5.0 (2026-11-28): Wörterbücher für alle 27 Sprachen sind enthalten; es handelt sich um lokale Dateien, die keine Datenerhebung hinzufügen.
- 0.4.0 (2026-11-27): Prüfung des Netzwerkprotokolls; strengere Behandlung von Passwortfeldern.
- 0.3.0 (2026-11-18): keine Änderung bei der Datenverarbeitung.

## Kontakt
Fragen und Meldungen: https://github.com/chiuta/ERATA/issues
