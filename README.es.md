# ERATA — corrector sin conexión para el navegador

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · **Español** · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versión: 0.5.2 · Última actualización: 26 de diciembre de 2026

ERATA es una extensión de navegador que revisa ortografía, gramática, puntuación y tipografía **por completo en tu dispositivo**. Sin cuenta, sin servidor, sin telemetría: tu texto nunca sale de tu ordenador. Está desarrollada en modo «clean-room» (véase [CLEANROOM.md](CLEANROOM.md)) y publicada bajo licencia Apache-2.0.

## Funciones
- Funciona en campos `textarea`, `input` y `contenteditable`, incluidos los editores enriquecidos. Los subrayados se dibujan en una capa aparte y **nunca modifican el DOM de la página**.
- **Detección del idioma por párrafo**: los pasajes en otra lengua no provocan falsas alarmas.
- **Rumano en profundidad**: ș/ț con coma en lugar de cedilla, «să/sa», «într-un», «între 5 și 10», coma ante «dar/însă», meses en minúscula, pleonasmos, clíticos y más.
- **Restauración de signos diacríticos** (ro, fr, es, pt), solo cuando la corrección es inequívoca.
- Marcadores accesibles: los tipos de error se distinguen también por la forma de la línea (ondulada, continua, discontinua, punteada), no solo por el color.
- Diccionario personal, reglas propias (regex), interruptor por sitio, importación y exportación de ajustes, importación de cualquier diccionario Hunspell.
- Página Estudio de texto, «Corregir todo», índice de legibilidad, dos comprobaciones de estilo (oraciones muy largas, repeticiones cercanas).
- Reformulación opcional con un modelo **local** (punto de acceso compatible con OpenAI, solo en `localhost`), desactivada por defecto.
- Interfaz en 27 idiomas: los 8 básicos (ro, en, fr, it, es, pt, de, hu), los idiomas de las minorías nacionales de Rumanía y, novedad de la 0.5.0, esperanto y latín. El idioma de la interfaz es independiente del idioma que se revisa.

Atajos: `Alt+Shift+F` corrige todo en el campo activo, `Alt+Shift+E` activa o desactiva ERATA en el sitio actual. Teclado: Alt+Mayús+Espacio sugerencias · Alt+Mayús+M menú · Esc cerrar.

## Todas las opciones y funciones
Todo lo que se puede configurar o usar, en un solo lugar.

- **Categorías de revisión.** La ortografía, la gramática, la puntuación, la tipografía y el estilo se pueden activar o desactivar por separado.
- **Idiomas.** Detección automática por párrafo, o idioma forzado para un campo (menú del campo, Estudio de texto); idioma predeterminado; variante del inglés: US + GB, solo US o solo GB.
- **Interfaz.** 27 idiomas de interfaz, independientes del idioma revisado; disposición de derecha a izquierda para el yidis.
- **Avisos de estilo.** Umbral de «frase larga» (15–120 palabras, 40 por defecto) y avisos de repeticiones cercanas.
- **Diccionario personal e ignorar.** Añadir una palabra, ignorar un aviso, desactivar una regla (se reactiva en los ajustes), desactivar ERATA en un sitio; un interruptor general.
- **Reglas propias.** Reglas regex propias con patrón, sustitución, mensaje e idioma; los patrones inseguros o demasiado complejos se rechazan.
- **Diccionarios.** Estado del diccionario de cada uno de los 27 idiomas; importar un diccionario Hunspell (.aff + .dic, o ZIP/.oxt/.xpi) y eliminarlo después; ortografía opcional con listas parciales de palabras.
- **Corregir todo y diacríticos.** «Corregir todo», restauración de diacríticos (ro, fr, es, pt) y página Estudio de texto con botón de copiar.
- **Reescritura local.** Desactivada por defecto: nombre del modelo y un punto de acceso solo en localhost; el navegador pide permiso.
- **En el campo.** Insignia en el campo activada o no; ocultar el corrector nativo del navegador; los campos marcados `data-erata="off"` se omiten.
- **Copia de seguridad.** Exportar e importar todos los ajustes en un archivo JSON.
- **Atajos.** Alt+Shift+F corregir todo · Alt+Shift+E activar/desactivar en este sitio · Alt+Shift+Space sugerencias · Alt+Shift+M menú · Esc cerrar.
- **Accesibilidad.** Las marcas se distinguen por la forma de la línea; la interfaz sigue el tema oscuro, el alto contraste, los colores forzados y la reducción de movimiento del sistema; se puede usar con el teclado; las correcciones se anuncian a los lectores de pantalla.

## Idiomas admitidos: lo que realmente hay
Desde la 0.5.0 cada uno de los 27 idiomas incluye un diccionario, pero la calidad, la antigüedad y la licencia varían mucho. La tabla se genera a partir de `dict/meta.json` (fuente de verdad, junto con `dict/LICENSES.md`); «Reglas» cuenta los objetos-regla propios del idioma.

| Idioma | Ortografía | Versión del diccionario | Fecha original | Licencia usada | Calidad | Reglas |
|---|---|---|---|---|---|---|
| English (en) | incluido | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | completo | 5 |
| Română (ro) | incluido | 3.3.10 | 2026-07-27 | MPL-1.1 | completo | 18 |
| Français (fr) | incluido | 7.7 | 2026-07-04 | MPL-2.0 | completo | 5 |
| Italiano (it) | incluido | 5.1.1 | 2022-11-11 | GPL-3.0 | completo | 11 |
| Español (es) | incluido | 2.9 | 2025-02-13 | MPL-1.1 | completo | 3 |
| Português (pt) | incluido | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | completo | 2 |
| Deutsch (de) | incluido | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | completo | 13 |
| Magyar (hu) | incluido | 1.9 | 2025-12-16 | MPL-2.0 | completo | 12 |
| Українська (uk) | incluido | 6.7.5 | 2026-02-25 | MPL-1.1 | completo | 15 |
| Türkçe (tr) | incluido | 1.1.1 | 2023-12-30 | MPL-2.0 | completo | 13 |
| Qırımtatarca (crh) | incluido, desactivado por defecto | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | lista de palabras | 6 |
| Русский (ru) | incluido | 1.0.9 | 2026-08-19 | MPL-2.0 | completo | 15 |
| Српски (sr) | incluido | 2019-04 | 2019-04-20 | MPL-2.0 | completo | 13 |
| Slovenčina (sk) | incluido | 2.4.8 | 2024-09-13 | MPL-1.1 | completo | 11 |
| Български (bg) | incluido | 4.x | 2018-06-29 | GPL-2.0 | completo | 14 |
| Hrvatski (hr) | incluido | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | completo | 12 |
| Ελληνικά (el) | incluido | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | completo | 12 |
| ייִדיש (yi) | incluido | 9f537e5 | 2017-05-11 | GPL-3.0 | completo | 6 |
| Čeština (cs) | incluido | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | completo | 13 |
| Polski (pl) | incluido | 20260511 | 2026-06-10 | MPL-1.1 | completo | 11 |
| Հայերեն (hy) | incluido | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | completo | 13 |
| Русиньскый (rue) | incluido, desactivado por defecto | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | lista de palabras | 6 |
| Shqip (sq) | incluido | 1.26.11 | 2026-11-06 | GPL-3.0 | completo | 9 |
| Македонски (mk) | incluido | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | completo | 10 |
| Romani (rmy) | incluido, desactivado por defecto | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | lista de palabras | 5 |
| Esperanto (eo) | incluido | 2021-04 | 2021-04-11 | GPL-2.0 | completo | 11 |
| Latina (la) | incluido | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | completo | 5 |

- **Calidad.** *Completo* es un diccionario Hunspell de verdad. *Lista de palabras* (crh, rmy, rue) es una lista parcial que este proyecto construyó a partir de fuentes libres: cubre cerca del 92–94 % de un texto del mismo ámbito, pero solo el 44–67 % de un texto técnico. La ortografía con estos tres está **desactivada por defecto**; si la activas en las opciones, solo muestra indicios discretos, con más falsas alarmas.
- **Licencias.** Los diccionarios son datos de terceros con sus propias licencias, no Apache-2.0. Varios son solo GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) y se distribuyen bajo GPL, sin modificar salvo la conversión a UTF-8; cuando se ofrecen varias licencias, la columna muestra aquella bajo la que ERATA los redistribuye. Detalles: [dict/LICENSES.md](dict/LICENSES.md). Para el hr, el archivo original dice solo «LGPL/SISSL», así que la versión de la LGPL (2.1) no está especificada allí.
- **Reglas.** Cada idioma recibe además 12 reglas comunes y 2 comprobaciones de estilo. Las cifras cuentan objetos-regla (muchos agrupan varios patrones) y no dicen nada de la corrección; el rumano es el más profundo, mientras que en, es, pt, fr, la y rmy solo tienen unas pocas.
- Cualquier otro diccionario Hunspell se puede importar como par `.aff` + `.dic` o como paquete ZIP/`.oxt`/`.xpi` con un solo par; el detector de idioma solo conoce los 27 de arriba. Como máximo cuatro diccionarios permanecen en memoria (LRU); el paquete comprimido pesa unos 37 MB.

## Traducciones
La interfaz, este README y la página de presentación existen en 27 idiomas. Ocho de ellos (ro, en, fr, it, es, pt, de, hu) son los idiomas básicos del proyecto; diecisiete se añadieron en la 0.4.0 y dos (esperanto y latín) en la 0.5.0. **Traducción automática, aún no revisada por un hablante nativo. Las correcciones son bienvenidas: https://github.com/chiuta/ERATA/issues** Menor confianza: rusino, romaní, tártaro de Crimea, yidis y latín; media: armenio y albanés. Los documentos de `docs/l10n/` también son traducciones automáticas, y prevalece el texto en inglés. Traducir la interfaz no añade corrección ortográfica: consulta la tabla anterior para saber qué se comprueba realmente.

## Privacidad
Toda la revisión se hace dentro de la extensión. No existe servidor de ERATA, cuenta, telemetría ni analítica, y la extensión no pide permisos de red. La única excepción es la reformulación local, opcional y desactivada por defecto, que puede enviar una oración a un punto de acceso `localhost`/`127.0.0.1` que tú elijas. Los ajustes, el diccionario personal y los diccionarios importados permanecen en `storage.local` e IndexedDB, en tu dispositivo. Se ignoran los campos de contraseña, correo electrónico y tarjeta, y los marcados con `data-erata="off"`. Aparte, el botón «Buscar una versión nueva» de la ventana emergente pide a `api.github.com` la lista de versiones publicadas, solo cuando lo pulsas: GitHub ve entonces tu dirección IP y no se envía ningún texto tuyo. Detalles: [PRIVACY.md](PRIVACY.md).

## Instalación
Por ahora ERATA se compila desde el código fuente.
```bash
npm i && npm run dicts && npm run build
```
- **Requisitos:** navegadores basados en Chromium (Chrome, Edge, Opera) versión 120 o posterior; Firefox 142 o posterior; Safari 17 o posterior (sin probar).
- **Chrome / Edge / Opera:** abre `chrome://extensions`, activa el modo desarrollador, elige «Cargar descomprimida» y selecciona `dist/chrome`.
- **Firefox:** abre `about:debugging`, elige «Cargar complemento temporal» y selecciona `dist/firefox/manifest.json`.
- **Safari (con Xcode, solo macOS):** `xcrun safari-web-extension-converter dist/safari`, y luego compila y ejecuta el proyecto de Xcode generado. La versión para Safari **no ha sido probada** por el autor; véase [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
ERATA no contiene ni deriva nada del código, las reglas (XML/Java), los datos o los mensajes de LanguageTool ni de ningún otro corrector. El analizador Hunspell, las reglas, el detector de idioma y los algoritmos de sugerencias se escribieron desde cero, a partir de descripciones públicas del formato y de conocimientos generales de gramática y tipografía. Los diccionarios incluidos son proyectos Hunspell independientes, con sus propias licencias ([dict/LICENSES.md](dict/LICENSES.md)). Método completo: [CLEANROOM.md](CLEANROOM.md).

## Comparación con las alternativas (breve y honesta)
Versión completa, con fuentes y salvedades: [docs/COMPARISON.md](docs/COMPARISON.md). Los datos de la competencia proceden de páginas públicas consultadas el 2026-11-18; lo que allí figura como *no verificado* no está confirmado.

- **LanguageTool, Grammarly, Microsoft Editor:** cobertura gramatical mucho mayor en los idiomas principales (LanguageTool publica cifras de reglas del orden de miles para inglés, francés, alemán, español y portugués), además de funciones de claridad y reescritura, Google Docs y móvil. Por defecto envían el texto a los servidores del proveedor. ERATA no.
- **Harper:** también totalmente local y muy activo, pero solo para inglés.
- **Corrector ortográfico nativo del navegador:** local en su modo básico, solo ortografía, sin gramática.
- **Vale y LTeX+:** herramientas para desarrolladores (editores, línea de comandos), no extensiones de navegador.
- **Dónde es útil ERATA:** una extensión local que combina ortografía y reglas específicas para rumano, francés, español, portugués e inglés, con restauración de diacríticos, reglas propias y diccionarios importados. En rumano, las fuentes halladas sugieren que las soluciones establecidas son relativamente débiles (Microsoft Editor: solo ortografía; la página del proyecto LanguageTool no muestra cambios recientes de reglas para el rumano); son declaraciones públicas, no una prueba comparativa.
- **Dónde pierde:** ERATA tiene unos 270 objetos-regla propios de cada idioma repartidos en 27 idiomas, más 12 reglas comunes y 2 comprobaciones de estilo (recuento aproximado de objetos, sin auditar), frente a los miles de reglas por idioma principal de LanguageTool; la mayoría de los idiomas añadidos desde la 0.4.0 tienen entre 5 y 15 reglas y se apoyan sobre todo en la ortografía del diccionario. No existe ninguna medición de precisión/exhaustividad sobre un corpus independiente: los conjuntos de evaluación los escribió el autor.

## Límites conocidos
- Muchas menos reglas gramaticales que los correctores consolidados; no hay capa estadística para errores con palabras reales.
- Solo se revisan los primeros 80 000 caracteres del texto de un campo; el resto queda sin revisar.
- Sin Google Docs (editor sobre canvas), sin móvil, sin integración de escritorio ni con procesadores de texto.
- Las pruebas automáticas solo se ejecutan en Chromium. Firefox pasa `web-ext lint`, pero aquí no se ha ejecutado en un navegador. Safari no está probado.
- El tártaro de Crimea, el rusino y el romaní solo tienen listas de palabras parciales: la ortografía está desactivada por defecto y produce más falsas alarmas al activarla. Los demás diccionarios difieren en antigüedad y calidad (varios son de 2017–2019).
- Los diccionarios GPL incluidos se distribuyen bajo sus propias licencias, no Apache-2.0. El paquete pesa unos 37 MB comprimido (unos 150 MB descomprimido) porque lleva 30 diccionarios.
- Las traducciones de la interfaz y de los documentos son traducciones automáticas sin revisar, y los conjuntos de evaluación los escribió el autor, así que no son una referencia independiente.
- Sin auditoría de accesibilidad independiente.
- El proyecto es nuevo (primeras versiones del 18 de noviembre de 2026): aún no tiene usuarios ni trayectoria.

## Desarrollo
Requiere Node.js >= 24.
```bash
npm i            # instala las dependencias
npm run dicts    # copia los diccionarios Hunspell en dict/
npm test         # pruebas unitarias
npm run build    # genera dist/chrome, dist/firefox, dist/safari
```
`npm run pack` crea además archivos `.zip`.

## Diccionarios incluidos y GPL

Los diccionarios son datos de terceros con sus propias licencias (no Apache-2.0); varios son solo GPL. Si redistribuye el paquete, debe cumplir esas licencias. Explicación completa y de referencia (en inglés): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licencia
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Véase [LICENSE](LICENSE). Los diccionarios incluidos conservan sus propias licencias ([dict/LICENSES.md](dict/LICENSES.md)).

## Apoyo
Si ERATA te resulta útil, puedes apoyar su desarrollo: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Calidad y seguridad

Aviso de vulnerabilidades: [SECURITY.md](SECURITY.md). Actualización de dependencias: Dependabot. Notas sobre el estado de las pruebas (en inglés): [README.md](README.md#quality-and-security).
