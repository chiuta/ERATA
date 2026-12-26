# ERATA — correcteur hors ligne pour le navigateur

[English](README.md) · [Română](README.ro.md) · **Français** · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Version : 0.5.2 · Dernière mise à jour : 26 décembre 2026

ERATA est une extension de navigateur qui vérifie l’orthographe, la grammaire, la ponctuation et la typographie **entièrement sur votre appareil**. Pas de compte, pas de serveur, pas de télémétrie : votre texte ne quitte jamais votre ordinateur. Elle est développée en « clean-room » (voir [CLEANROOM.md](CLEANROOM.md)) et publiée sous licence Apache-2.0.

## Fonctionnalités
- Fonctionne dans les champs `textarea`, `input` et `contenteditable`, y compris les éditeurs riches. Les soulignements sont dessinés sur une couche séparée et **ne modifient jamais le DOM de la page**.
- **Détection de la langue par paragraphe** : un passage en langue étrangère ne déclenche pas de fausses alertes.
- **Roumain approfondi** : ș/ț avec virgule souscrite au lieu de la cédille, « să/sa », « într-un », « între 5 și 10 », virgule devant « dar/însă », mois en minuscules, pléonasmes, clitiques, etc.
- **Restauration des diacritiques** (ro, fr, es, pt), uniquement lorsque la correction est sans ambiguïté.
- Marqueurs accessibles : les types d’erreur se distinguent aussi par la forme du trait (ondulé, plein, tireté, pointillé), pas seulement par la couleur.
- Dictionnaire personnel, règles personnalisées (regex), activation par site, import/export des réglages, import de tout dictionnaire Hunspell.
- Page Studio de texte, « Tout corriger », indice de lisibilité, deux contrôles de style (phrases très longues, répétitions rapprochées).
- Reformulation facultative via un modèle **local** (point d’accès compatible OpenAI, uniquement sur `localhost`), désactivée par défaut.
- Interface en 27 langues : les 8 langues de base (ro, en, fr, it, es, pt, de, hu), les langues des minorités nationales de Roumanie et, nouveauté de la 0.5.0, l’espéranto et le latin. La langue de l’interface est indépendante de la langue vérifiée.

Raccourcis : `Alt+Shift+F` corrige tout dans le champ actif, `Alt+Shift+E` active ou désactive ERATA sur le site courant. Clavier : Alt+Maj+Espace suggestions · Alt+Maj+M menu · Échap fermer.

## Toutes les options et fonctions
Tout ce que vous pouvez régler ou utiliser, au même endroit.

- **Catégories de vérification.** L’orthographe, la grammaire, la ponctuation, la typographie et le style peuvent être activés ou désactivés séparément.
- **Langues.** Détection automatique par paragraphe, ou langue imposée pour un champ (menu du champ, Studio de texte) ; langue par défaut ; variante de l’anglais : US + GB, US seule ou GB seule.
- **Interface.** 27 langues d’interface, indépendantes de la langue vérifiée ; disposition de droite à gauche pour le yiddish.
- **Conseils de style.** Seuil de « phrase longue » (15–120 mots, 40 par défaut) et signalement des répétitions rapprochées.
- **Dictionnaire personnel et exceptions.** Ajouter un mot, ignorer une alerte, désactiver une règle (la réactiver dans les réglages), désactiver ERATA sur un site ; un interrupteur général.
- **Règles personnelles.** Vos propres règles regex avec motif, remplacement, message et langue ; les motifs dangereux ou trop complexes sont refusés.
- **Dictionnaires.** État du dictionnaire de chacune des 27 langues ; import d’un dictionnaire Hunspell (.aff + .dic, ou ZIP/.oxt/.xpi) et suppression ultérieure ; orthographe optionnelle avec des listes de mots partielles.
- **Tout corriger et diacritiques.** « Tout corriger », restauration des diacritiques (ro, fr, es, pt) et page Studio de texte avec bouton de copie.
- **Réécriture locale.** Désactivée par défaut : nom du modèle et point d’accès sur localhost uniquement ; le navigateur demande l’autorisation.
- **Dans le champ.** Pastille dans le champ activée ou non ; masquage du correcteur natif du navigateur ; les champs marqués `data-erata="off"` sont ignorés.
- **Sauvegarde.** Export et import de tous les réglages dans un fichier JSON.
- **Raccourcis.** Alt+Shift+F tout corriger · Alt+Shift+E activer/désactiver sur ce site · Alt+Shift+Space suggestions · Alt+Shift+M menu · Échap fermer.
- **Accessibilité.** Les marques diffèrent par la forme du trait ; l’interface suit le thème sombre, le contraste élevé, les couleurs forcées et la réduction des animations du système ; utilisable au clavier ; les corrections sont annoncées aux lecteurs d’écran.

## Langues prises en charge — ce qui existe réellement
Depuis la 0.5.0, chacune des 27 langues dispose d’un dictionnaire intégré, mais la qualité, l’ancienneté et la licence varient beaucoup. Le tableau est généré à partir de `dict/meta.json` (source de vérité, avec `dict/LICENSES.md`) ; « Règles » compte les objets-règles propres à la langue.

| Langue | Orthographe | Version du dictionnaire | Date en amont | Licence utilisée | Qualité | Règles |
|---|---|---|---|---|---|---|
| English (en) | intégré | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | complet | 5 |
| Română (ro) | intégré | 3.3.10 | 2026-07-27 | MPL-1.1 | complet | 18 |
| Français (fr) | intégré | 7.7 | 2026-07-04 | MPL-2.0 | complet | 5 |
| Italiano (it) | intégré | 5.1.1 | 2022-11-11 | GPL-3.0 | complet | 11 |
| Español (es) | intégré | 2.9 | 2025-02-13 | MPL-1.1 | complet | 3 |
| Português (pt) | intégré | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | complet | 2 |
| Deutsch (de) | intégré | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | complet | 13 |
| Magyar (hu) | intégré | 1.9 | 2025-12-16 | MPL-2.0 | complet | 12 |
| Українська (uk) | intégré | 6.7.5 | 2026-02-25 | MPL-1.1 | complet | 15 |
| Türkçe (tr) | intégré | 1.1.1 | 2023-12-30 | MPL-2.0 | complet | 13 |
| Qırımtatarca (crh) | intégré, désactivé par défaut | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | liste de mots | 6 |
| Русский (ru) | intégré | 1.0.9 | 2026-08-19 | MPL-2.0 | complet | 15 |
| Српски (sr) | intégré | 2019-04 | 2019-04-20 | MPL-2.0 | complet | 13 |
| Slovenčina (sk) | intégré | 2.4.8 | 2024-09-13 | MPL-1.1 | complet | 11 |
| Български (bg) | intégré | 4.x | 2018-06-29 | GPL-2.0 | complet | 14 |
| Hrvatski (hr) | intégré | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | complet | 12 |
| Ελληνικά (el) | intégré | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | complet | 12 |
| ייִדיש (yi) | intégré | 9f537e5 | 2017-05-11 | GPL-3.0 | complet | 6 |
| Čeština (cs) | intégré | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | complet | 13 |
| Polski (pl) | intégré | 20260511 | 2026-06-10 | MPL-1.1 | complet | 11 |
| Հայերեն (hy) | intégré | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | complet | 13 |
| Русиньскый (rue) | intégré, désactivé par défaut | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | liste de mots | 6 |
| Shqip (sq) | intégré | 1.26.11 | 2026-11-06 | GPL-3.0 | complet | 9 |
| Македонски (mk) | intégré | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | complet | 10 |
| Romani (rmy) | intégré, désactivé par défaut | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | liste de mots | 5 |
| Esperanto (eo) | intégré | 2021-04 | 2021-04-11 | GPL-2.0 | complet | 11 |
| Latina (la) | intégré | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | complet | 5 |

- **Qualité.** *Complet* désigne un vrai dictionnaire Hunspell. *Liste de mots* (crh, rmy, rue) est une liste partielle construite par ce projet à partir de sources libres : environ 92–94 % de couverture sur un texte du même domaine, seulement 44–67 % sur un texte technique. L’orthographe avec ces trois langues est **désactivée par défaut** ; si vous l’activez dans les options, elle n’affiche que des indices discrets, avec davantage de fausses alertes.
- **Licences.** Les dictionnaires sont des données tierces sous leurs propres licences, et non sous Apache-2.0. Plusieurs sont uniquement sous GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) et sont livrés sous GPL, sans modification hormis la conversion en UTF-8 ; lorsque plusieurs licences sont proposées, la colonne indique celle sous laquelle ERATA les redistribue. Détails : [dict/LICENSES.md](dict/LICENSES.md). Pour le hr, le fichier amont indique seulement « LGPL/SISSL » ; la version de la LGPL (2.1) n’y est donc pas précisée.
- **Règles.** Chaque langue reçoit aussi 12 règles communes et 2 contrôles de style. Les chiffres comptent des objets-règles (beaucoup regroupent plusieurs motifs) et ne disent rien de la justesse ; le roumain est le plus approfondi, tandis que en, es, pt, fr, la et rmy n’en ont que quelques-unes.
- Tout autre dictionnaire Hunspell peut être importé sous forme de paire `.aff` + `.dic` ou d’archive ZIP/`.oxt`/`.xpi` contenant une seule paire ; le détecteur de langue ne connaît que les 27 langues ci-dessus. Quatre dictionnaires au plus restent en mémoire (LRU) ; le paquet compressé fait environ 37 Mo.

## Traductions
L’interface, ce README et la page de présentation existent en 27 langues. Huit d’entre elles (ro, en, fr, it, es, pt, de, hu) sont les langues de base du projet ; dix-sept ont été ajoutées dans la 0.4.0 et deux (espéranto et latin) dans la 0.5.0. **Traduction automatique, pas encore relue par un locuteur natif. Les corrections sont bienvenues : https://github.com/chiuta/ERATA/issues** Confiance la plus faible : ruthène, romani, tatar de Crimée, yiddish et latin ; moyenne : arménien et albanais. Les documents de `docs/l10n/` sont eux aussi traduits automatiquement, et le texte anglais fait foi. Traduire l’interface n’ajoute pas de vérification orthographique : voir le tableau ci-dessus pour ce qui est réellement vérifié.

## Confidentialité
Toute la vérification s’effectue à l’intérieur de l’extension. Il n’y a ni serveur ERATA, ni compte, ni télémétrie, ni outil d’analyse, et l’extension ne demande aucune permission réseau. La seule exception est la reformulation locale, facultative et désactivée par défaut, qui peut envoyer une phrase à un point d’accès `localhost`/`127.0.0.1` de votre choix. Les réglages, le dictionnaire personnel et les dictionnaires importés restent dans `storage.local` et IndexedDB, sur votre appareil. Les champs de mot de passe, d’e-mail et de carte bancaire, ainsi que ceux marqués `data-erata="off"`, sont ignorés. Par ailleurs, le bouton « Rechercher une nouvelle version » de la fenêtre popup demande la liste des versions à `api.github.com`, uniquement lorsque vous appuyez dessus : GitHub voit alors votre adresse IP, et aucun de vos textes n’est envoyé. Détails : [PRIVACY.md](PRIVACY.md).

## Installation
Pour l’instant, ERATA se compile depuis les sources.
```bash
npm i && npm run dicts && npm run build
```
- **Prérequis :** navigateurs basés sur Chromium (Chrome, Edge, Opera) version 120 ou plus récente ; Firefox 142 ou plus récent ; Safari 17 ou plus récent (non testé).
- **Chrome / Edge / Opera :** ouvrez `chrome://extensions`, activez le mode développeur, choisissez « Charger l’extension non empaquetée » et sélectionnez `dist/chrome`.
- **Firefox :** ouvrez `about:debugging`, choisissez « Charger un module complémentaire temporaire » et sélectionnez `dist/firefox/manifest.json`.
- **Safari (via Xcode, macOS uniquement) :** `xcrun safari-web-extension-converter dist/safari`, puis compilez et lancez le projet Xcode généré. La version Safari **n’a pas été testée** par l’auteur ; voir [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA ne contient et ne dérive rien du code, des règles (XML/Java), des données ou des messages de LanguageTool ni d’aucun autre correcteur. L’analyseur Hunspell, les règles, le détecteur de langue et les algorithmes de suggestion ont été écrits de zéro, à partir de descriptions publiques du format et de connaissances générales en grammaire et en typographie. Les dictionnaires inclus sont des projets Hunspell indépendants, sous leurs propres licences ([dict/LICENSES.md](dict/LICENSES.md)). Méthode complète : [CLEANROOM.md](CLEANROOM.md).

## Comparaison avec les alternatives (courte et honnête)
Version détaillée, avec sources et réserves : [docs/COMPARISON.md](docs/COMPARISON.md). Les informations sur les concurrents proviennent de pages publiques consultées le 2026-11-18 ; ce qui y est marqué *non vérifié* n’est pas confirmé.

- **LanguageTool, Grammarly, Microsoft Editor :** couverture grammaticale bien plus large dans les grandes langues (LanguageTool publie des nombres de règles de l’ordre de plusieurs milliers pour l’anglais, le français, l’allemand, l’espagnol et le portugais), plus des fonctions de clarté et de réécriture, Google Docs et mobile. Ils envoient par défaut le texte aux serveurs de l’éditeur. Pas ERATA.
- **Harper :** également 100 % local et très actif, mais pour l’anglais uniquement.
- **Correcteur orthographique natif du navigateur :** local en mode de base, orthographe seulement, pas de grammaire.
- **Vale et LTeX+ :** outils pour développeurs (éditeurs, ligne de commande), pas des extensions de navigateur.
- **Où ERATA est utile :** une extension locale qui associe orthographe et règles ciblées pour le roumain, le français, l’espagnol, le portugais et l’anglais, avec restauration des diacritiques, règles personnalisées et dictionnaires importés. Pour le roumain, les sources trouvées laissent penser que les solutions établies sont relativement faibles (Microsoft Editor : orthographe seule ; la page du projet LanguageTool n’indique aucune modification récente des règles pour le roumain) ; il s’agit de déclarations publiques, pas d’un test comparatif.
- **Où elle perd :** ERATA compte environ 270 objets-règles propres aux langues, répartis sur 27 langues, plus 12 règles communes et 2 contrôles de style (décompte approximatif d’objets, non audité), contre des milliers de règles par grande langue dans LanguageTool ; la plupart des langues ajoutées depuis la 0.4.0 ont entre 5 et 15 règles et reposent surtout sur l’orthographe du dictionnaire. Aucune mesure de précision/rappel sur un corpus indépendant n’existe : les jeux d’évaluation ont été écrits par l’auteur.

## Limites connues
- Beaucoup moins de règles grammaticales que les correcteurs établis ; pas de couche statistique pour les erreurs de mots réels.
- Seuls les 80 000 premiers caractères du texte d’un champ sont vérifiés ; le reste n’est pas contrôlé.
- Pas de Google Docs (éditeur sur canvas), pas de mobile, pas d’intégration au bureau ni aux traitements de texte.
- Les tests automatisés ne tournent que sur Chromium. Firefox passe `web-ext lint` mais n’a pas été lancé dans un navigateur ici. Safari n’est pas testé.
- Le tatar de Crimée, le ruthène et le romani n’ont que des listes de mots partielles : l’orthographe est désactivée par défaut et produit plus de fausses alertes une fois activée. Les autres dictionnaires diffèrent par l’âge et la qualité (plusieurs datent de 2017–2019).
- Les dictionnaires GPL intégrés sont livrés sous leurs propres licences, et non sous Apache-2.0. Le paquet fait environ 37 Mo compressé (environ 150 Mo décompressé), car il contient 30 dictionnaires.
- Les traductions de l’interface et des documents sont des traductions automatiques non relues, et les jeux d’évaluation ont été écrits par l’auteur : ce n’est pas une référence indépendante.
- Pas d’audit d’accessibilité indépendant.
- Le projet est récent (premières versions du 18 novembre 2026) : pas encore d’utilisateurs ni d’historique.

## Développement
Nécessite Node.js >= 24.
```bash
npm i            # installe les dépendances
npm run dicts    # copie les dictionnaires Hunspell dans dict/
npm test         # tests unitaires
npm run build    # produit dist/chrome, dist/firefox, dist/safari
```
`npm run pack` crée en plus des archives `.zip`.

## Dictionnaires inclus et GPL

Les dictionnaires sont des données tierces sous leurs propres licences (et non Apache-2.0) ; plusieurs sont uniquement sous GPL. Si vous redistribuez le paquet, vous devez respecter ces licences. Explication complète faisant foi (en anglais) : [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licence
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Voir [LICENSE](LICENSE). Les dictionnaires inclus conservent leurs propres licences ([dict/LICENSES.md](dict/LICENSES.md)).

## Soutien
Si ERATA vous est utile, vous pouvez soutenir son développement : [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Qualité et sécurité

Signalement des vulnérabilités : [SECURITY.md](SECURITY.md). Mises à jour des dépendances : Dependabot. Notes sur l'état des tests (en anglais) : [README.md](README.md#quality-and-security).
