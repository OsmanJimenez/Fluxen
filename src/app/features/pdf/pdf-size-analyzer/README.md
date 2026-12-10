# PDF Size Analyzer (`pdf-size-analyzer`)

Analiza qué objetos internos consumen espacio dentro de un PDF (imágenes XObject, fuentes embebidas, flujos de contenido de página y sobrecarga estructural).

## Qué hace esta feature
- Enumera todos los objetos indirectos `PDFRawStream` mediante `@cantoo/pdf-lib` y calcula la proporción exacta de bytes.

## Archivos de la slice
- `pdf-size-analyzer.definition.ts`, `pdf-size-analyzer.logic.ts`, `pdf-size-analyzer.component.{ts,html,scss}`, `pdf-size-analyzer.spec.ts`.

## Limitaciones reales
- Mide los flujos comprimidos tal como están almacenados en el archivo PDF.
