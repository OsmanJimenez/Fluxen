# Placeholder Image Generator (`placeholder-image`)

Generador local de imágenes de relleno (*placeholders*) de cualquier tamaño (`16×16` hasta `4096×4096`) exportables como PNG, WebP, JPG o SVG.

## Funcionalidad real

- **Dimensiones exactas y presets:** soporta OG `1200×630`, Full HD, `16:9`, Cuadrado `512` o cualquier tamaño personalizado.
- **4 formatos:** genera SVG vectorial con escape XML seguro o rasteriza en Canvas a PNG, WebP o JPG.

## Estructura del Vertical Slice

- `placeholder-image.definition.ts` — Registro y carga diferida.
- `placeholder-image.logic.ts` — `buildPlaceholderSvg` y `generatePlaceholderBlob`.
- `placeholder-image.component.ts` / `.html` / `.scss` — Vista previa instantánea y controles.
- `placeholder-image.spec.ts` — Pruebas de etiqueta por defecto y escape XML.

## Limitaciones reales

- Genera imágenes sólidas tipográficas sin fotografías aleatorias externas (100 % offline).
