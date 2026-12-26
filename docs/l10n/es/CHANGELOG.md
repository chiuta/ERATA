# Registro de cambios

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · **Español** · [Português](../pt/CHANGELOG.md) · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Versión: 0.5.2 · Última actualización: 26 de diciembre de 2026

## 0.5.2 — 2026-12-26
### Añadido
- Botón **«Buscar una versión nueva»** en la ventana emergente, en los 27 idiomas de la interfaz. Solo al pulsarlo pide a `api.github.com` la lista de versiones publicadas e indica si hay una más reciente; no descarga ni instala nada. GitHub ve entonces tu dirección IP. La política de seguridad de contenido permite ahora también conexiones con `api.github.com`, y con ninguna otra dirección externa; ningún permiso nuevo.

## 0.5.1 — 2026-11-28
### Cambiado
- **Auditoría de seguridad.** La mensajería entre el script de la página y el script en segundo plano está restringida; una política de seguridad de contenido bloquea las páginas de la extensión (sin script, marco ni datos remotos); la reformulación opcional con modelo local solo acepta direcciones http simples `localhost` / `127.0.0.1`, sin credenciales, y rechaza las redirecciones; la compilación es reproducible y falla ante cualquier otra llamada de red, eval o inyección de HTML; `LICENSE` y `NOTICE` van incluidos en el paquete; las acciones de CI están fijadas a SHA de commit.
- **Licencias de los diccionarios.** Se incluyen los avisos de licencia de cada diccionario; el búlgaro se redistribuye ahora bajo GPL-2.0 (la revisión fijada del origen solo contiene ese texto; la triple licencia solo consta en los metadatos de npm) y pasa a la lista «solo GPL»; para el croata, el README indica que la versión de la LGPL no está especificada en el origen.

### Corregido
- **Documentación, traducciones y sitio:** comando de instalación para Safari (`dist/safari`), afirmaciones obsoletas o sin verificar en las comparaciones, tamaños y versiones, una línea de requisitos, correcciones de alfabetos mezclados y de terminología en la interfaz y los README, un texto de privacidad acorde con los permisos reales, metaetiquetas del sitio, diseño de derecha a izquierda y desbordamiento en pantallas pequeñas.
- Correcciones diversas de las auditorías del motor y de la extensión.

## 0.5.0 — 2026-11-28
### Añadido
- **27 idiomas**: el esperanto y el latín se suman a los 25 de la 0.4.0 (interfaz, README, página de presentación, paquetes de reglas, diccionarios). Sus traducciones son traducciones automáticas aún no revisadas por hablantes nativos (menor confianza: latín, además de rue, rmy, crh, yi; moderada: hy, sq).
- **Diccionarios Hunspell incluidos para los 27 idiomas** (30 archivos de diccionario: en-GB, pt-PT y el serbio en alfabeto latino son variantes). Antes solo se incluían ro, en, fr, es y pt. Cada diccionario conserva su propia licencia, indicada con la versión, la fecha original y el SHA-256 en `dict/LICENSES.md` y `dict/meta.json`; varios son solo GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) y se distribuyen bajo la GPL, no bajo MIT.
- **Listas de palabras parciales** elaboradas por el proyecto a partir de fuentes libres para el tártaro de Crimea, el rusino y el romaní (cobertura de alrededor del 92–94 % de un texto del mismo ámbito, 44–67 % de un texto técnico). La ortografía con ellas está **desactivada por defecto**; una opción la activa y solo muestra indicaciones discretas.
- Paquetes de reglas propios para los 27 idiomas (unos 270 objetos de regla específicos de cada idioma, más 12 reglas compartidas y 2 comprobaciones de estilo); los paquetes de alemán e italiano pasaron de un puñado de reglas a 13 y 11. Registro generado por `npm run rules`.
- **Importación de diccionarios desde un ZIP** (`.zip`, `.oxt`, `.xpi`) que contenga exactamente un `.aff` y un `.dic`, además del par de archivos; lo lee un lector de ZIP mínimo integrado y no se escribe nada en el disco.
- Detección de idioma ampliada a los 27 idiomas, con un conjunto de evaluación de fragmentos cortos.
- Documentación actualizada: tabla del README generada a partir de `dict/meta.json`, `docs/COMPARISON.md` puesto al día, barras de idiomas en cada documento traducido (`node scripts/doc-bars.mjs`).

### Cambiado
- Los diccionarios se cargan de forma diferida, en el primer uso de un idioma, y como máximo cuatro permanecen en memoria (LRU, con protección para los usados recientemente y un tope estricto), de modo que un documento en varios idiomas no los recarga en cada párrafo. El paquete pasó de unos 3 MB a unos 37 MB comprimido.
- Motor Hunspell: las entradas homónimas conservan sus propias marcas, combinaciones de prefijo más sufijo, circunfijos, compuestos en tiempo polinómico, mayúsculas griegas sin tonos, sufijos con apóstrofo de las lenguas túrquicas, macrones opcionales en latín, grafías yidis equivalentes.

### Corregido
- Una regla de idioma que propone una sustitución para el mismo rango prevalece ahora sobre la alarma ortográfica genérica; un cambio solo de mayúsculas ya no se ofrece como corrección segura (nunca en alemán, donde las mayúsculas distinguen los sustantivos).
- La ortografía solo comprueba las palabras escritas en una escritura del idioma del párrafo; los compuestos con guion solo señalan las partes desconocidas.
- Reglas: falsos positivos y negativos corregidos en varias reglas compartidas y en las de alemán e italiano.

### Carencias conocidas
- Todas las traducciones de la interfaz y de los documentos son traducciones automáticas sin revisar; prevalece el texto en inglés.
- Los conjuntos de evaluación los escribe el autor; no hay un benchmark independiente. Los paquetes de reglas son pequeños en la mayoría de los idiomas.
- Firefox se analiza con lint, no se ejecuta; Safari sin probar. Las listas de palabras parciales producen más falsas alarmas cuando se activan.

## 0.4.1 — 2026-11-28
### Corregido
- Los subrayados y la tarjeta al pasar el cursor aparecían desplazados por el relleno del campo en los elementos `<input>` de Chrome 159, que informa de la caja de contenido (no de la caja de relleno) mediante `clientLeft`/`clientWidth` en los campos de entrada. Ahora la caja del campo se deduce de una forma que funciona con ambos comportamientos. Descubierto al ejecutar la auditoría de Chromium en un navegador más reciente en CI.
- Suite de pruebas: el suavizado subpíxel (LCD) del texto dejaba franjas rojizas que las comprobaciones de píxeles contaban como subrayados en el ejecutor de CI; la auditoría ahora lo desactiva y vuelve a ser bloqueante en CI. Se conservan las capturas de pantalla de los fallos y los diagnósticos de geometría.

## 0.4.0 — 2026-11-27
### Añadido
- Interfaz, README y página de presentación en **25 idiomas**: los 8 principales más los idiomas de las minorías nacionales de Rumanía (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Los 17 nuevos son traducciones automáticas aún no revisadas por hablantes nativos (menor confianza: rue, rmy, crh, yi; moderada: hy, sq). Metadatos de tienda (`_locales`) solo para las configuraciones regionales que aceptan las tiendas de los navegadores. El yidis se maqueta de derecha a izquierda.
- Acceso por teclado: `Alt+Shift+Space` abre las sugerencias en el cursor, `Alt+Shift+M` abre el menú del campo; trampa de foco, Esc, restauración del foco, etiquetas ARIA localizadas.
- `npm run eval`: precisión/exhaustividad/F1 por idioma y por regla sobre un conjunto etiquetado escrito por el autor (no independiente), falsas alarmas por cada 1000 palabras en corpus correctos escritos por el autor, tasa de detección de idioma.
- La página de presentación se ensambla ahora a partir de `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); las cadenas de la interfaz están en `extension/i18n/*.js`.

### Corregido (segunda auditoría adversarial)
- Motor: tiempo cuadrático con entradas de 1 MB (división en oraciones, consulta de palabras vecinas, RO_SA): de más de 120 s a menos de 4 s; presupuesto de tiempo estricto.
- Hunspell: bucle infinito con `REP ^`/`$`, compuestos exponenciales, sugerencias lentas en francés (~1,2 s a ~0,2 s); los diccionarios mal formados/con BOM/CRLF/UTF-16/en codificación heredada se cargan con avisos en lugar de lanzar una excepción.
- Reglas: falsos positivos/negativos en EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; los nombres propios y las citas extranjeras ya no provocan alarmas ortográficas; tres casos de `fixAll` no idempotentes.
- Detección de idioma en fragmentos cortos (3–50 palabras): del 76,9 % al 97,5 % en el conjunto del autor.
- Caché: colisiones de firmas, resultados obsoletos tras la invalidación, envenenamiento por un diccionario defectuoso; opciones saneadas; reglas de usuario inseguras (ReDoS) rechazadas en el motor y en la extensión, con un mensaje localizado.
- Extensión: interfaz invisible bajo `<dialog>` modal/popover/pantalla completa (ahora en la capa superior); subrayados ausentes bajo una CSP estricta; geometría errónea bajo transformaciones CSS, zoom, texto vertical, RTL y contenedores con desplazamiento recortados; composición IME, deshacer nativo y selección protegidos; service worker dormido/huérfano gestionado (reintento, insignia de «conexión perdida»).
- Privacidad: un campo de contraseña cambiado a texto («mostrar contraseña») sigue excluido; la detección de campos sensibles usa `type`/`autocomplete`/`inputmode` en lugar de una expresión regular amplia sobre el nombre; el registro de red muestra 0 solicitudes externas de la extensión.
- Accesibilidad: paleta de contraste AA, correcciones del modo de colores forzados, estado «Comprobando…».

### Carencias conocidas
- Los mensajes del motor (explicaciones de las reglas) solo están localizados en el idioma comprobado/inglés, no en los 25 idiomas de la interfaz.
- Los conjuntos de evaluación los escribe el autor; no hay un benchmark independiente. No hay corrección ortográfica del húngaro ni de otros idiomas minoritarios: traducir la interfaz no añade ningún diccionario.
- Firefox se analiza con lint, no se ejecuta; Safari sin probar. Un contenteditable girado no tiene subrayados; los iframes diminutos recortan la tarjeta.

## 0.3.0 — 2026-11-18
- Auditoría adversarial del motor, las reglas y la extensión.
- Añadido `docs/COMPARISON.md`: una comparación adversarial y con fuentes con las alternativas (los datos no verificados están marcados).
- Interfaz disponible en 8 idiomas: ro, en, fr, it, es, pt, de, hu.
- Documentación en 8 idiomas (README.md más README.ro/fr/it/es/pt/de/hu.md); el README indica ahora con exactitud que ro, en, fr, es y pt tienen paquetes de reglas dedicados y de e it, mínimos.
- Húngaro: solo interfaz, sin corrección ortográfica ni reglas por ahora (se dice abiertamente en la documentación).
- Añadida una página de presentación.
- Línea de licencia actualizada a «Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)».

### Corregido
- Motor: tokenizador cuadrático en tramos largos (4,7 s -> 47 ms), retroceso catastrófico en SENTENCE_CAPITAL y RO_VIRGULA_DAR, resolución de solapamientos en O(n^2), límite de coincidencias por párrafo, búsqueda binaria en los rangos protegidos.
- Motor: la caché de resultados se indexa ahora por todo el diccionario personal.
- Extensión: los ajustes almacenados dañados se sanean; las reglas regex de usuario inseguras/ReDoS se rechazan; la importación de diccionarios tolera codificaciones desconocidas (cp1250, etc.).
- Interfaz: añadidos italiano, portugués, alemán y húngaro (8 idiomas), nombre/descripción de la extensión localizados (_locales).
- Carencias conocidas: navegación solo con teclado de la tarjeta/el panel, IME, reposicionamiento en zonas de desplazamiento anidadas, algunas cadenas aria aún sin localizar; el húngaro todavía no tiene corrección ortográfica.

## 0.2.0 — 2026-11-18
- ro: 11 reglas nuevas (clíticos, iar/i-ar, ia/ea, a/ai/am, niciun, «nu X, ci Y», vocativo, compuestos).
- pt: reglas; de e it: paquetes de reglas (diccionario importado por el usuario).
- Destino de compilación para Safari (sin probar) y flujo de trabajo de macOS.

## 0.1.0 — 2026-11-18
- Motor clean-room: analizador Hunspell propio, sugerencias, detección de idioma por párrafo.
- Idiomas: ro, en (US/GB), fr, es, pt (ortografía); reglas dedicadas para ro, en, fr, es.
- Restauración de diacríticos (ro/fr/es/pt) y «Corregir todo».
- Extensión MV3: textarea, input, contenteditable; popup, ajustes, Estudio de texto.
- Diccionario personal, reglas propias (regex), importación de diccionarios Hunspell, reformulación local opcional.
