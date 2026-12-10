# PowerPoint (PPTX) a PDF (`pptx-to-pdf`)

Conversor estructural local de presentaciones `.pptx` a páginas PDF panorámicas 16:9.

## Qué hace esta feature
- Extrae `ppt/slides/slide*.xml` en orden numérico natural usando `@zip.js/zip.js`.
- Previsualiza las tarjetas de cada diapositiva (título y viñetas) y genera un PDF 16:9 (`960×540 pt`) numerado con `@cantoo/pdf-lib`.

## Archivos de la slice
- `pptx-to-pdf.definition.ts`: definición y manifiesto lazy.
- `pptx-to-pdf.logic.ts`: lectura de diapositivas PPTX y maquetación 16:9.
- `pptx-to-pdf.component.{ts,html,scss}`: selector PPTX, cuadrícula de vista previa y descarga PDF.
- `pptx-to-pdf.spec.ts`: verifica orden natural de diapositivas, títulos y dimensiones 16:9 del PDF generado.

## Limitaciones reales
- Reconstrucción textual estructurada: no replica fondos vectoriales, transiciones, SmartArt ni imágenes incrustadas de PowerPoint.
