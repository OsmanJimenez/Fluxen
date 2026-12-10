# Font Preview (`font-inspector`)

Inspector y previsualizador local de archivos de fuentes tipográficas (`.ttf`, `.otf`, `.woff`, `.woff2`) con lectura de cabecera binaria SFNT y renderizado en vivo vía `FontFace`.

## Funcionalidad real

- **Inspección binaria real:** detecta el formato (`TrueType (TTF)`, `OpenType CFF (OTF)`, `WOFF`, `WOFF2`), cuenta las tablas SFNT y extrae metadatos de la tabla `name` (Familia, Subfamilia, Versión, PostScript Name) en archivos TTF/OTF sin comprimir.
- **Carga local en memoria:** registra la fuente mediante la API nativa `FontFace` del navegador y la limpia automáticamente en `ngOnDestroy`.
- **Tres vistas interactivas:** Espécimen editable (con controles de tamaño, tracking e interlineado), Cascada tipográfica (`12px` a `64px`) y Grilla de glifos básicos.

## Estructura del Vertical Slice

- `font-inspector.definition.ts` — Registro y carga diferida.
- `font-inspector.logic.ts` — `inspectFontBinary` (parser binario SFNT/WOFF/WOFF2), `WATERFALL_SIZES` y `GLYPH_GROUPS`.
- `font-inspector.component.ts` / `.html` / `.scss` — Interfaz interactiva de carga e inspección.
- `font-inspector.spec.ts` — Pruebas binarias con fixtures deterministas de WOFF2 y TTF con tabla `name`.

## Limitaciones reales

- En archivos `WOFF`/`WOFF2` comprimidos, la cabecera binaria reporta formato y número de tablas, pero no descomprime el payload Brotli/zlib para leer la tabla `name` (el navegador sigue renderizando la fuente normalmente vía `FontFace`).
