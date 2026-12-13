# ERATA — Méthodologie clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · **Français** · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Version : 0.5.1 · Dernière mise à jour : 28 novembre 2026

ERATA est écrit de zéro. Il **ne contient pas et ne dérive pas** du code, des règles (XML/Java), des données ou des textes de messages de LanguageTool ni d'aucun autre correcteur.

## Ce qui a été fait
- **Le moteur Hunspell** (`src/core/hunspell.js`) est notre propre implémentation du format `.aff`/`.dic`, écrite à partir de la description publique du format (préfixes, suffixes, drapeaux de continuation, composition, REP, MAP, KEY, TRY, ICONV et autres).
- **Les règles** (`src/core/rules/*.js`) ont été écrites de façon originale, à partir de la connaissance générale de la grammaire, de l'orthographe et de la typographie de chaque langue (grammaires et orthographes normatives), chacune sous la forme d'une fonction JavaScript ou d'une table qui nous est propre.
- **La détection de la langue** (`src/core/langid.js`) repose sur la détection du système d'écriture et sur des listes, rédigées à la main, de mots-outils et de lettres distinctives.
- **Les suggestions** (distance de Damerau–Levenshtein pondérée, variantes diacritiques, REP, découpage des mots) sont nos propres algorithmes.
- **Les données d'évaluation** placées dans `test/eval/` (corpus corrects, jeux d'erreurs étiquetés, fragments de détection) ont été rédigées par le projet lui-même.

## Ce qui n'a PAS été fait
- Aucun fichier du dépôt LanguageTool n'a été ouvert, copié ou traduit.
- Aucun identifiant de règle, aucune formulation de message ni aucun jeu d'exemples d'autres projets n'a été reproduit.
- Aucun n-gramme ni modèle de LanguageTool ou d'autres correcteurs n'a été utilisé.
- La comparaison de `docs/COMPARISON.md` s'appuie uniquement sur des pages produit publiques, de la documentation et des fiches de boutiques d'extensions.

## Les dictionnaires sont des données tierces
Les dictionnaires de `dict/` ne font **pas** partie du code clean-room et ne sont **pas** sous la licence Apache-2.0 d'ERATA. Ce sont des projets Hunspell indépendants, livrés comme fichiers de données séparés sous leurs propres licences (GPL, LGPL, MPL, BSD, MIT et autres), et ERATA les lit avec son propre analyseur. `dict/LICENSES.md` indique, pour chaque fichier, la source, la version, la date amont et la licence.

Trois dictionnaires n'existaient pas sous forme de projets Hunspell prêts à l'emploi et ont été **construits par ce projet à partir de sources libres**, avec attribution : le tatar de Crimée (formes générées avec l'analyseur libre Apertium, complétées par des textes libres), le ruthène et le romani (listes de mots tirées de ressources lexicales libres et de textes libres). Chaque entrée provient d'une source citée ; aucun mot n'a été inventé. Ce sont des listes de mots à couverture partielle, et les scripts de construction se trouvent dans `tools/dict-extra/`.

## Traductions
L'interface, le README, la page de présentation et ces documents existent en 27 langues. En dehors des huit langues principales, les traductions sont des traductions automatiques originales des textes anglais du projet et n'ont pas encore été relues par des locuteurs natifs.

## Règles pour les contributions
1. Écrivez la règle à partir de votre propre connaissance de la langue, et non en suivant un autre correcteur.
2. Ajoutez des tests : des phrases que la règle doit signaler et des phrases correctes qu'elle ne doit pas signaler, dans `test/`.
3. Si vous avez consulté une grammaire ou un dictionnaire normatif, citez-le dans le message de commit.
4. Un nouveau dictionnaire exige une licence libre claire et une source documentée.
