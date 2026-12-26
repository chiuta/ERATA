# ERATA — Confidentialité

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · **Français** · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Version : 0.5.2 · Dernière mise à jour : 26 décembre 2026

**Votre texte ne quitte jamais votre appareil.** ERATA n'a ni serveur, ni compte, ni télémétrie, ni statistiques d'usage.

## Ce que l'extension fait de votre texte
- Toutes les vérifications (orthographe, grammaire, ponctuation, typographie, détection de la langue) s'exécutent **en local**, à l'intérieur de l'extension. Le texte du champ dans lequel vous écrivez est lu sur les pages où l’extension s’exécute et n’est transmis qu’au script d’arrière-plan de l’extension, via la messagerie des extensions du navigateur ; il n’est jamais envoyé sur le réseau.
- Les dictionnaires de toutes les langues prises en charge sont des fichiers livrés dans l'extension. Ils sont chargés depuis le paquet de l'extension à la première utilisation d'une langue ; rien n'est téléchargé.
- L’extension ne demande **aucune permission réseau ni d’hôte** à l’installation ; la seule permission capable d’accéder au réseau est celle, facultative et limitée à localhost, décrite ci-dessous. Ses pages sont verrouillées par une politique de sécurité du contenu qui n’autorise ni script, ni cadre, ni données distants, hormis la liste des versions fournie par `api.github.com` (voir ci-dessous). Un audit automatisé du journal réseau dans Chromium n’a enregistré aucune requête externe de l’extension, et la compilation échoue si le code contient un autre appel réseau, un eval ou une injection de HTML.
- Autorisations : `storage` et `activeTab`, plus un script de contenu sur chaque page et chaque cadre (`<all_urls>`) ; les navigateurs décrivent cela comme un accès à vos données sur tous les sites web. Le script ne réagit qu’aux champs de texte modifiables et transmet leur texte au processus d’arrière-plan de l’extension, jamais à un site web ni à un serveur distant (voir l’exception ci-dessous).

## La seule exception, facultative
- La « reformulation avec un modèle local » est **désactivée par défaut**. Si vous l'activez, une phrase que vous choisissez peut être envoyée à un point de terminaison sur `localhost` / `127.0.0.1` que vous configurez vous-même. La permission n'est demandée qu'au moment où vous activez la fonction, et aucun autre hôte n'est autorisé: seules les adresses http simples sur `localhost` / `127.0.0.1` sont acceptées, sans identifiants dans l’adresse, et une redirection vers toute autre adresse est refusée.

## La vérification de version, à votre demande
- La fenêtre popup comporte un bouton « Rechercher une nouvelle version ». Uniquement lorsque vous appuyez dessus, l’extension demande à `api.github.com` la liste publique des versions d’ERATA (ou des étiquettes, s’il n’y a pas de version publiée). GitHub voit alors votre adresse IP et les en-têtes habituels de la requête de votre navigateur ; aucun texte, réglage, dictionnaire ni cookie n’est envoyé, rien n’est téléchargé ni installé, et la réponse n’est pas conservée.

## Ce qui est stocké, et où
- Les réglages, votre dictionnaire personnel, vos propres règles et les dictionnaires que vous importez sont conservés dans le `storage.local` du navigateur et dans IndexedDB, sur cet appareil uniquement.
- Rien n'est synchronisé avec un compte et rien n'est partagé avec l'auteur.

## Champs qui ne sont jamais vérifiés
- Les champs de mot de passe, d’e-mail, de carte de paiement, de code à usage unique, d’adresse et autres champs d’identité similaires (reconnus par leur type, leurs indices d’autocomplétion et des noms de mots entiers), ainsi que tout champ marqué `data-erata="off"`, sont ignorés.
- Un champ qui a été, à un moment quelconque, de type `password` reste exclu, même après l'usage d'un bouton « afficher le mot de passe ».

## Changements entre les versions
- 0.5.2 (2026-12-26) : un bouton « Rechercher une nouvelle version » dans la fenêtre popup ; il ne contacte `api.github.com` que lorsque vous appuyez dessus.
- 0.5.0 (2026-11-28) : les dictionnaires des 27 langues sont intégrés au paquet ; ce sont des fichiers locaux qui n'ajoutent aucune collecte de données.
- 0.4.0 (2026-11-27) : audit du journal réseau ; traitement plus strict des champs de mot de passe.
- 0.3.0 (2026-11-18) : aucun changement dans le traitement des données.

## Contact
Questions et signalements : https://github.com/chiuta/ERATA/issues
