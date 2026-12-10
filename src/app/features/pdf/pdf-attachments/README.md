# PDF Attachment Extractor (`pdf-attachments`)

Inspecciona el árbol `/Names /EmbeddedFiles` de un PDF y permite descargar los archivos embebidos localmente.

## Qué hace esta feature
- Extrae flujos de archivos adjuntos incrustados mediante `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-attachments.definition.ts`, `pdf-attachments.logic.ts`, `pdf-attachments.component.{ts,html,scss}`, `pdf-attachments.spec.ts`.

## Limitaciones reales
- Extrae adjuntos directos en `/EmbeddedFiles /Names`; adjuntos comprimidos con filtros personalizados se entregan en su flujo binario almacenado.
