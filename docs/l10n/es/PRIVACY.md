# ERATA — Privacidad

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · **Español** · [Português](../pt/PRIVACY.md) · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versión: 0.5.2 · Última actualización: 26 de diciembre de 2026

**Tu texto nunca sale de tu dispositivo.** ERATA no tiene servidor, ni cuenta, ni telemetría ni analítica.

## Qué hace la extensión con tu texto
- Todas las comprobaciones (ortografía, gramática, puntuación, tipografía, detección del idioma) se ejecutan **en local**, dentro de la extensión. El texto del campo en el que escribes se lee en las páginas donde se ejecuta la extensión y solo se entrega al script en segundo plano de la propia extensión mediante la mensajería de extensiones del navegador; nunca se envía por la red.
- Los diccionarios de todos los idiomas admitidos son archivos incluidos en la extensión. Se cargan desde el paquete de la extensión la primera vez que se usa un idioma; no se descarga nada.
- La extensión no solicita **ningún permiso de red ni de host** al instalarse; el único permiso capaz de usar la red es el opcional, solo para localhost, descrito más abajo. Sus páginas están bloqueadas por una política de seguridad de contenido que no permite scripts, marcos ni datos remotos, salvo la lista de versiones de `api.github.com` (véase más abajo). Una auditoría automática del registro de red en Chromium no registró ninguna petición externa de la extensión, y la compilación falla si el código contiene cualquier otra llamada de red, eval o inyección de HTML.
- Permisos: `storage` y `activeTab`, más un script de contenido en cada página y marco (`<all_urls>`); los navegadores lo describen como acceso a tus datos en todos los sitios web. El script solo reacciona a los campos de texto editables y pasa su texto al proceso en segundo plano de la extensión, nunca a un sitio web ni a un servidor remoto (véase la excepción más abajo).

## La única excepción, opcional
- La «reformulación con un modelo local» está **desactivada por defecto**. Si la activas, una frase que tú elijas puede enviarse a un endpoint en `localhost` / `127.0.0.1` que configuras tú mismo. El permiso solo se solicita cuando activas la función, y no se admite ningún otro host: solo se aceptan direcciones http simples en `localhost` / `127.0.0.1`, sin credenciales en la dirección, y se rechaza cualquier redirección a otra dirección.

## La comprobación de versión que tú inicias
- La ventana emergente tiene un botón «Buscar una versión nueva». Solo cuando lo pulsas, la extensión pide a `api.github.com` la lista pública de versiones de ERATA (o de etiquetas, si no hay ninguna versión publicada). GitHub ve entonces tu dirección IP y las cabeceras habituales de la petición del navegador; no se envían texto, ajustes, diccionarios ni cookies, no se descarga ni se instala nada y la respuesta no se guarda.

## Qué se almacena y dónde
- Los ajustes, tu diccionario personal, tus propias reglas y los diccionarios que importes se guardan en el `storage.local` del navegador y en IndexedDB, únicamente en este dispositivo.
- Nada se sincroniza con una cuenta y nada se comparte con el autor.

## Campos que nunca se comprueban
- Los campos de contraseña, correo electrónico, tarjeta de pago, código de un solo uso, dirección y otros campos de identidad similares (reconocidos por el tipo, las pistas de autocompletado y los nombres de palabra completa), así como cualquier campo marcado con `data-erata="off"`, se ignoran.
- Un campo que alguna vez haya sido de tipo `password` sigue excluido, incluso después de usar un botón de «mostrar contraseña».

## Cambios entre versiones
- 0.5.2 (2026-12-26): botón «Buscar una versión nueva» en la ventana emergente; solo contacta con `api.github.com` cuando lo pulsas.
- 0.5.0 (2026-11-28): los diccionarios de los 27 idiomas van incluidos en el paquete; son archivos locales y no añaden ninguna recogida de datos.
- 0.4.0 (2026-11-27): auditoría del registro de red; tratamiento más estricto de los campos de contraseña.
- 0.3.0 (2026-11-18): sin cambios en el tratamiento de los datos.

## Contacto
Preguntas e informes: https://github.com/chiuta/ERATA/issues
