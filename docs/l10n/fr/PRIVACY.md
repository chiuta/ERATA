# ERATA — Confidentialité

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · **Français** · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Version : 0.5.0 · Dernière mise à jour : 28 novembre 2026

**Votre texte ne quitte jamais votre appareil.** ERATA n'a ni serveur, ni compte, ni télémétrie, ni statistiques d'usage.

## Ce que l'extension fait de votre texte
- Toutes les vérifications (orthographe, grammaire, ponctuation, typographie, détection de la langue) s'exécutent **en local**, à l'intérieur de l'extension.
- Les dictionnaires de toutes les langues prises en charge sont des fichiers livrés dans l'extension. Ils sont chargés depuis le paquet de l'extension à la première utilisation d'une langue ; rien n'est téléchargé.
- L'extension ne demande **aucune permission réseau**. Un audit du journal réseau dans Chromium n'a enregistré aucune requête externe provenant de l'extension.

## La seule exception, facultative
- La « reformulation avec un modèle local » est **désactivée par défaut**. Si vous l'activez, une phrase que vous choisissez peut être envoyée à un point de terminaison sur `localhost` / `127.0.0.1` que vous configurez vous-même. La permission n'est demandée qu'au moment où vous activez la fonction, et aucun autre hôte n'est autorisé.

## Ce qui est stocké, et où
- Les réglages, votre dictionnaire personnel, vos propres règles et les dictionnaires que vous importez sont conservés dans le `storage.local` du navigateur et dans IndexedDB, sur cet appareil uniquement.
- Rien n'est synchronisé avec un compte et rien n'est partagé avec l'auteur.

## Champs qui ne sont jamais vérifiés
- Les champs de mot de passe, d'adresse e-mail et de carte de paiement, ainsi que tout champ marqué `data-erata="off"`, sont ignorés.
- Un champ qui a été, à un moment quelconque, de type `password` reste exclu, même après l'usage d'un bouton « afficher le mot de passe ».

## Changements entre les versions
- 0.5.0 (2026-11-28) : les dictionnaires des 27 langues sont intégrés au paquet ; ce sont des fichiers locaux qui n'ajoutent aucune collecte de données.
- 0.4.0 (2026-11-27) : audit du journal réseau ; traitement plus strict des champs de mot de passe.
- 0.3.0 (2026-11-18) : aucun changement dans le traitement des données.

## Contact
Questions et signalements : https://github.com/chiuta/ERATA/issues
