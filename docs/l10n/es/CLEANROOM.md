# ERATA — Metodología clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · **Español** · [Português](../pt/CLEANROOM.md) · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Versión: 0.5.1 · Última actualización: 28 de noviembre de 2026

ERATA está escrito desde cero. **No contiene ni deriva** del código, las reglas (XML/Java), los datos ni los textos de mensajes de LanguageTool ni de ningún otro corrector.

## Qué se hizo
- **El motor Hunspell** (`src/core/hunspell.js`) es una implementación propia del formato `.aff`/`.dic`, escrita a partir de la descripción pública del formato (prefijos, sufijos, indicadores de continuación, composición, REP, MAP, KEY, TRY, ICONV y otros).
- **Las reglas** (`src/core/rules/*.js`) se escribieron de forma original, a partir del conocimiento general de la gramática, la ortografía y la tipografía de cada idioma (gramáticas y ortografías normativas), cada una como función de JavaScript o como tabla propia.
- **La detección del idioma** (`src/core/langid.js`) emplea la detección del sistema de escritura y listas, elaboradas a mano, de palabras funcionales y de letras distintivas.
- **Las sugerencias** (distancia de Damerau–Levenshtein ponderada, variantes con diacríticos, REP, división de palabras) son algoritmos propios.
- **Los datos de evaluación** de `test/eval/` (corpus correctos, conjuntos de errores etiquetados, fragmentos de detección) los escribió el propio proyecto.

## Qué NO se hizo
- No se abrió, copió ni tradujo ningún archivo del repositorio de LanguageTool.
- No se reprodujeron identificadores de reglas, redacciones de mensajes ni conjuntos de ejemplos de otros proyectos.
- No se usaron n-gramas ni modelos de LanguageTool ni de otros correctores.
- La comparación de `docs/COMPARISON.md` se basa únicamente en páginas públicas de producto, documentación y fichas de las tiendas de extensiones.

## Los diccionarios son datos de terceros
Los diccionarios de `dict/` **no** forman parte del código clean-room y **no** están bajo la licencia Apache-2.0 de ERATA. Son proyectos Hunspell independientes, distribuidos como archivos de datos separados bajo sus propias licencias (GPL, LGPL, MPL, BSD, MIT y otras), y ERATA los lee con su propio analizador. `dict/LICENSES.md` indica, para cada archivo, la fuente, la versión, la fecha del proyecto original y la licencia.

Tres diccionarios no existían como proyectos Hunspell ya hechos y fueron **construidos por este proyecto a partir de fuentes libres**, con atribución: tártaro de Crimea (formas generadas con el analizador libre Apertium, más textos libres), rusino y romaní (listas de palabras procedentes de recursos léxicos libres y de textos libres). Cada entrada procede de una fuente citada; no se inventó ninguna palabra. Son listas de palabras de cobertura parcial, y los scripts de construcción están en `tools/dict-extra/`.

## Traducciones
La interfaz, el README, la página de presentación y estos documentos existen en 27 idiomas. Aparte de los ocho idiomas principales, las traducciones son traducciones automáticas originales de los textos ingleses del proyecto y todavía no han sido revisadas por hablantes nativos.

## Reglas para las contribuciones
1. Escribe la regla a partir de tu propio conocimiento del idioma, no siguiendo a otro corrector.
2. Añade pruebas: frases que la regla debe señalar y frases correctas que no debe señalar, en `test/`.
3. Si consultaste una gramática o un diccionario normativo, cítalo en el mensaje de commit.
4. Un diccionario nuevo necesita una licencia libre clara y una fuente documentada.
