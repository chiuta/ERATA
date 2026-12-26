# Journal des modifications

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · **Français** · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Version : 0.5.2 · Dernière mise à jour : 26 décembre 2026

## 0.5.2 — 2026-12-26
### Ajouté
- Bouton **« Rechercher une nouvelle version »** dans la fenêtre popup, dans les 27 langues de l’interface. Uniquement lorsqu’on appuie dessus, il demande à `api.github.com` la liste des versions publiées et indique s’il en existe une plus récente ; rien n’est téléchargé ni installé. GitHub voit alors votre adresse IP. La politique de sécurité du contenu autorise désormais aussi les connexions vers `api.github.com`, et vers aucune autre adresse extérieure ; aucune nouvelle permission.

## 0.5.1 — 2026-11-28
### Modifié
- **Audit de sécurité.** La messagerie entre le script de la page et le script d’arrière-plan est restreinte ; une politique de sécurité du contenu verrouille les pages de l’extension (ni script, ni cadre, ni données distants) ; la reformulation facultative par modèle local n’accepte que des adresses http simples `localhost` / `127.0.0.1`, sans identifiants, et refuse les redirections ; la compilation est reproductible et échoue au moindre autre appel réseau, eval ou injection de HTML ; `LICENSE` et `NOTICE` sont fournis dans le paquet ; les actions CI sont épinglées sur des SHA de commit.
- **Licences des dictionnaires.** Les avis de licence sont fournis pour chaque dictionnaire ; le bulgare est désormais redistribué sous GPL-2.0 (la révision amont figée ne contient que ce texte ; la triple licence n’est attestée que par les métadonnées npm) et rejoint la liste « GPL uniquement » ; pour le croate, le README précise que la version de la LGPL n’est pas indiquée en amont.

### Corrigé
- **Documentation, traductions et site :** commande d’installation pour Safari (`dist/safari`), affirmations périmées ou non vérifiées dans les comparaisons, tailles et versions, une ligne de prérequis, corrections d’alphabets mélangés et de terminologie dans l’interface et les README, un texte de confidentialité conforme aux permissions réelles, balises meta du site, mise en page de droite à gauche et débordement sur petits écrans.
- Corrections diverses issues des audits du moteur et de l’extension.

## 0.5.0 — 2026-11-28
### Ajouté
- **27 langues** : l'espéranto et le latin rejoignent les 25 de la 0.4.0 (interface, README, page de présentation, paquets de règles, dictionnaires). Leurs traductions sont des traductions automatiques non encore relues par des locuteurs natifs (confiance la plus faible : latin, ainsi que rue, rmy, crh, yi ; moyenne : hy, sq).
- **Dictionnaires Hunspell intégrés pour les 27 langues** (30 fichiers de dictionnaire : en-GB, pt-PT et le serbe en alphabet latin sont des variantes). Auparavant, seuls ro, en, fr, es et pt étaient intégrés. Chaque dictionnaire conserve sa propre licence, indiquée avec la version, la date amont et le SHA-256 dans `dict/LICENSES.md` et `dict/meta.json` ; plusieurs sont uniquement sous GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) et sont distribués sous GPL, non sous MIT.
- **Listes de mots partielles** constituées par le projet à partir de sources libres pour le tatar de Crimée, le ruthène et le romani (couverture d'environ 92–94 % d'un texte du même domaine, 44–67 % d'un texte technique). L'orthographe avec ces listes est **désactivée par défaut** ; une option l'active et n'affiche que des indications discrètes.
- Paquets de règles propres pour les 27 langues (environ 270 objets de règle propres à chaque langue, plus 12 règles communes et 2 contrôles de style) ; les paquets allemand et italien sont passés de quelques règles à 13 et 11 règles. Registre généré par `npm run rules`.
- **Import de dictionnaire depuis un ZIP** (`.zip`, `.oxt`, `.xpi`) contenant exactement un `.aff` et un `.dic`, en plus de la paire de fichiers ; lu par un lecteur ZIP minimal intégré, rien n'est écrit sur le disque.
- Détection de la langue étendue aux 27 langues, avec un jeu d'évaluation de fragments courts.
- Documentation mise à jour : tableau du README généré à partir de `dict/meta.json`, `docs/COMPARISON.md` actualisé, barres de langues sur chaque document traduit (`node scripts/doc-bars.mjs`).

### Modifié
- Les dictionnaires sont chargés à la demande, à la première utilisation d'une langue, et quatre au plus restent en mémoire (LRU, avec une protection des plus récemment utilisés et une limite stricte), de sorte qu'un document en plusieurs langues ne les recharge pas à chaque paragraphe. Le paquet est passé d'environ 3 Mo à environ 37 Mo compressé.
- Moteur Hunspell : les entrées homonymes conservent leurs propres drapeaux, combinaisons préfixe plus suffixe, circonfixes, mots composés en temps polynomial, majuscules grecques sans tonos, suffixes à apostrophe des langues turciques, macrons facultatifs en latin, graphies yiddish équivalentes.

### Corrigé
- Une règle de langue qui propose un remplacement pour la même plage l'emporte désormais sur l'alerte orthographique générique ; un changement limité à la casse n'est plus proposé comme correction sûre (jamais en allemand, où les majuscules distinguent les noms).
- La vérification orthographique ne porte que sur les mots écrits dans une écriture de la langue du paragraphe ; les composés à trait d'union ne signalent que les parties inconnues.
- Règles : faux positifs et faux négatifs corrigés dans plusieurs règles communes ainsi que dans les règles allemandes et italiennes.

### Lacunes connues
- Toutes les traductions de l'interface et des documents sont des traductions automatiques non relues ; le texte anglais fait foi.
- Les jeux d'évaluation sont écrits par l'auteur ; il n'existe pas de benchmark indépendant. Les paquets de règles sont modestes dans la plupart des langues.
- Firefox est analysé par lint, non exécuté ; Safari n'est pas testé. Les listes de mots partielles produisent davantage de fausses alertes lorsqu'elles sont activées.

## 0.4.1 — 2026-11-28
### Corrigé
- Les soulignements et la carte au survol étaient décalés de la marge intérieure du champ dans les éléments `<input>` sous Chrome 159, qui renvoie la boîte de contenu (et non la boîte de marge intérieure) via `clientLeft`/`clientWidth` pour les champs de saisie. La boîte du champ est désormais déduite d'une manière qui fonctionne avec les deux comportements. Découvert en exécutant l'audit Chromium sur un navigateur plus récent en CI.
- Suite de tests : le lissage sous-pixel (LCD) du texte laissait des franges rougeâtres que les contrôles de pixels comptaient comme des soulignements sur l'exécuteur CI ; l'audit le désactive désormais et est de nouveau bloquant en CI. Les captures d'écran d'échec et les diagnostics de géométrie sont conservés.

## 0.4.0 — 2026-11-27
### Ajouté
- Interface, README et page de présentation en **25 langues** : les 8 principales plus les langues des minorités nationales de Roumanie (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Les 17 nouvelles sont des traductions automatiques non encore relues par des locuteurs natifs (confiance la plus faible : rue, rmy, crh, yi ; moyenne : hy, sq). Métadonnées de boutique (`_locales`) uniquement pour les locales acceptées par les boutiques des navigateurs. Le yiddish est présenté de droite à gauche.
- Accès au clavier : `Alt+Shift+Space` ouvre les suggestions au niveau du curseur, `Alt+Shift+M` ouvre le menu du champ ; piège du focus, Échap, restauration du focus, étiquettes ARIA localisées.
- `npm run eval` : précision/rappel/F1 par langue et par règle sur un jeu étiqueté écrit par l'auteur (non indépendant), fausses alertes pour 1000 mots sur des corpus corrects écrits par l'auteur, taux de détection de la langue.
- La page de présentation est désormais assemblée à partir de `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`) ; les chaînes de l'interface se trouvent dans `extension/i18n/*.js`.

### Corrigé (second audit contradictoire)
- Moteur : temps quadratique sur des entrées de 1 Mo (découpage en phrases, examen des mots voisins, RO_SA) : de plus de 120 s à moins de 4 s ; budget de temps strict.
- Hunspell : boucle infinie sur `REP ^`/`$`, composés exponentiels, suggestions françaises lentes (~1,2 s à ~0,2 s) ; les dictionnaires malformés/avec BOM/CRLF/UTF-16/en encodage ancien se chargent avec des avertissements au lieu de lever une exception.
- Règles : faux positifs/négatifs dans EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM ; les noms propres et les citations étrangères ne déclenchent plus d'alertes orthographiques ; trois cas de `fixAll` non idempotents.
- Détection de la langue sur des fragments courts (3–50 mots) : de 76,9 % à 97,5 % sur le jeu de l'auteur.
- Cache : collisions de signatures, résultats périmés après invalidation, empoisonnement par un dictionnaire défaillant ; options assainies ; règles utilisateur dangereuses (ReDoS) rejetées dans le moteur et dans l'extension, avec un message localisé.
- Extension : interface invisible sous `<dialog>` modal/popover/plein écran (désormais dans la couche supérieure) ; soulignements absents sous une CSP stricte ; géométrie erronée sous transformations CSS, zoom, texte vertical, RTL et conteneurs défilants rognés ; composition IME, annulation native et sélection protégées ; service worker en veille/orphelin géré (nouvelle tentative, badge « connexion perdue »).
- Confidentialité : un champ de mot de passe passé en texte (« afficher le mot de passe ») reste exclu ; la détection des champs sensibles utilise `type`/`autocomplete`/`inputmode` au lieu d'une large expression régulière sur le nom ; le journal réseau montre 0 requête externe de l'extension.
- Accessibilité : palette de contraste AA, corrections du mode couleurs forcées, état « Vérification… ».

### Lacunes connues
- Les messages du moteur (explications des règles) ne sont localisés que dans la langue vérifiée/en anglais, non dans les 25 langues de l'interface.
- Les jeux d'évaluation sont écrits par l'auteur ; il n'existe pas de benchmark indépendant. Pas de vérification orthographique du hongrois ni d'autres langues minoritaires : traduire l'interface n'ajoute aucun dictionnaire.
- Firefox est analysé par lint, non exécuté ; Safari n'est pas testé. Un contenteditable pivoté n'a pas de soulignements ; les très petits iframes rognent la carte.

## 0.3.0 — 2026-11-18
- Audit contradictoire du moteur, des règles et de l'extension.
- Ajout de `docs/COMPARISON.md` : une comparaison contradictoire et sourcée avec les alternatives (les faits non vérifiés sont signalés).
- Interface disponible en 8 langues : ro, en, fr, it, es, pt, de, hu.
- Documentation en 8 langues (README.md plus README.ro/fr/it/es/pt/de/hu.md) ; le README indique désormais avec exactitude que ro, en, fr, es et pt disposent de paquets de règles dédiés, et de et it de paquets minimaux.
- Hongrois : interface seulement, ni vérification orthographique ni règles pour l'instant (indiqué ouvertement dans la documentation).
- Ajout d'une page de présentation.
- Ligne de licence mise à jour en « Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio) ».

### Corrigé
- Moteur : analyseur lexical quadratique sur de longues suites (4,7 s -> 47 ms), retour sur trace catastrophique dans SENTENCE_CAPITAL et RO_VIRGULA_DAR, résolution des chevauchements en O(n^2), plafond de correspondances par paragraphe, recherche binaire dans les plages protégées.
- Moteur : le cache des résultats est désormais indexé sur l'ensemble du dictionnaire personnel.
- Extension : les paramètres stockés corrompus sont assainis ; les règles regex utilisateur dangereuses/ReDoS sont rejetées ; l'import de dictionnaire tolère les encodages inconnus (cp1250, etc.).
- Interface : italien, portugais, allemand et hongrois ajoutés (8 langues), nom/description de l'extension localisés (_locales).
- Lacunes connues : navigation au clavier seul de la carte/du panneau, IME, repositionnement dans les zones défilantes imbriquées, quelques chaînes aria pas encore localisées ; le hongrois n'a pas encore de vérification orthographique.

## 0.2.0 — 2026-11-18
- ro : 11 nouvelles règles (clitiques, iar/i-ar, ia/ea, a/ai/am, niciun, « nu X, ci Y », vocatif, composés).
- pt : règles ; de et it : paquets de règles (dictionnaire importé par l'utilisateur).
- Cible de build Safari (non testée) et workflow macOS.

## 0.1.0 — 2026-11-18
- Moteur clean-room : analyseur Hunspell propre, suggestions, détection de la langue par paragraphe.
- Langues : ro, en (US/GB), fr, es, pt (orthographe) ; règles dédiées pour ro, en, fr, es.
- Restauration des diacritiques (ro/fr/es/pt) et « Tout corriger ».
- Extension MV3 : textarea, input, contenteditable ; popup, paramètres, Studio de texte.
- Dictionnaire personnel, règles propres (regex), import de dictionnaires Hunspell, reformulation locale facultative.
