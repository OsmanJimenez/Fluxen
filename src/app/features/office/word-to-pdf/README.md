# Word (DOCX) a PDF (`word-to-pdf`)

Conversor estructural local de documentos `.docx` a PDF paginado A4 mediante `@zip.js/zip.js` y `@cantoo/pdf-lib`.

## Qué hace esta feature
- Descomprime `word/document.xml` en el navegador y extrae los párrafos reales (`<w:p>` / `<w:t>`).
- Muestra una vista previa textual de los párrafos extraídos y genera un PDF paginado A4 listo para descargar.

## Archivos de la slice
- `word-to-pdf.definition.ts`: definición y manifiesto lazy.
- `word-to-pdf.logic.ts`: lectura OOXML y maquetación paginada con `pdf-lib`.
- `word-to-pdf.component.{ts,html,scss}`: selector DOCX, aviso honesto de fidelidad estructural y descarga.
- `word-to-pdf.spec.ts`: construye un DOCX válido en memoria, ejecuta la conversión y verifica el PDF resultante recargándolo con `PDFDocument.load`.

## Limitaciones reales
- Conversión estructural de texto: no preserva estilos tipográficos personalizados de Word, imágenes embebidas, encabezados/pies de página complejos ni maquetación multicolumna.
