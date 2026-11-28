# ERATA en Safari (sin probar)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · **Español** · [Português](../pt/SAFARI.md) · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Versión: 0.5.0 · Última actualización: 28 de noviembre de 2026

**Advertencia:** la compilación para Safari no ha sido probada por el autor. Requiere macOS y Xcode.

## Compilación
1. Compila la extensión: `npm ci && npm run dicts && npm run build`. El resultado queda en `dist/safari`.
2. Conviértelo en un proyecto de Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Abre el proyecto de Xcode generado y elige un equipo de firma (una cuenta de Apple Developer para la distribución; «Sign to Run Locally» para uso personal).
4. Ejecuta la aplicación, luego abre Safari → Settings → Extensions (Ajustes → Extensiones), activa ERATA y concédele acceso a los sitios web.
5. Para el desarrollo: Safari → Develop → «Allow Unsigned Extensions» (Permitir extensiones sin firmar).

## Posibles limitaciones
- Los atajos de teclado (`commands`) pueden ignorarse; usa en su lugar la ventana emergente.
- Es posible que no se admitan las `optional_permissions` de la reformulación local (localhost).
- El service worker o la página en segundo plano pueden detenerse de forma más agresiva; los diccionarios se vuelven a cargar cuando hace falta.
- Sin verificar: los subrayados en `contenteditable` y la importación de diccionarios (IndexedDB).
