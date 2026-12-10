# Extract PDF Images (`pdf-images`)

Extractor local de imágenes raster incrustadas (objetos `XObject` e imágenes inline) dentro de documentos PDF mediante `pdfjs-dist`, exportables individualmente como PNG o en ZIP.

## Funcionalidad real

- **Inspección de lista de operadores PDF:** recorre `page.getOperatorList()` buscando `OPS.paintImageXObject` y `OPS.paintInlineImageXObject`, recuperando el bitmap o buffer RGB/Grayscale real desde `page.objs`.
- **Retroalimentación honesta:** si un PDF contiene solo texto o gráficos vectoriales sin imágenes raster incrustadas, lo informa explícitamente en lugar de renderizar páginas enteras como si fueran imágenes extraídas.

## Estructura del Vertical Slice

- `pdf-images.definition.ts` — Registro y carga diferida.
- `pdf-images.logic.ts` — `expandRawImageToRgba`, `extractEmbeddedImagesFromPdf` y `packageExtractedImagesZip`.
- `pdf-images.component.ts` / `.html` / `.scss` — Galería de imágenes extraídas con descarga individual y ZIP.
- `pdf-images.spec.ts` — Pruebas de expansión de canales RGB/Grayscale a RGBA.

## Limitaciones reales

- Extrae únicamente imágenes raster incrustadas; para convertir páginas completas de un PDF a imágenes utiliza `pdf-to-png` o `pdf-to-images`.
