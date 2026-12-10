# Favicon Generator (`favicon-generator`)

Genera un paquete web completo de favicons en ZIP (`favicon.ico` multitamaño, PNG 16/32/48, Apple Touch 180, PWA 192/512 y `site.webmanifest`) junto con el código HTML `<head>` listo para copiar.

## Funcionalidad real

- **Paquete completo en ZIP:** incluye `favicon.ico` binario real (`16/32/48`), todos los PNG estándar y `site.webmanifest` personalizado.
- **Vista previa de pestaña:** simula cómo se verá el icono en una pestaña del navegador junto al nombre del sitio.
- **HTML listo para copiar:** entrega las etiquetas `<link>` y `<meta name="theme-color">`.

## Estructura del Vertical Slice

- `favicon-generator.definition.ts` — Registro y carga diferida.
- `favicon-generator.logic.ts` — `FAVICON_TARGETS`, `buildFaviconHtmlTags`, `buildWebManifestJson` y `generateFaviconBundleZip`.
- `favicon-generator.component.ts` / `.html` / `.scss` — Estudio de favicons con copia de HTML.
- `favicon-generator.spec.ts` — Pruebas de generación de HTML y `site.webmanifest`.

## Limitaciones reales

- Para mejores resultados se recomienda subir una imagen cuadrada de al menos `512×512 px` o un archivo `.svg`.
