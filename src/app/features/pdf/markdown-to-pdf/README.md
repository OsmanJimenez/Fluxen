# Markdown to PDF (`markdown-to-pdf`)

Convierte documentos Markdown en PDF A4 estructurado con vista previa HTML en vivo, 100 % local.

## Qué hace esta feature
- Renderiza vista previa HTML segura (escapando etiquetas HTML crudas) para encabezados `#`, `##`, `###`, negritas, cursivas, código en línea y listas.
- Exporta directamente un PDF binario A4 con jerarquía tipográfica mediante `@cantoo/pdf-lib`.

## Archivos de la slice
- `markdown-to-pdf.definition.ts`, `markdown-to-pdf.logic.ts`, `markdown-to-pdf.component.{ts,html,scss}`, `markdown-to-pdf.spec.ts`.

## Limitaciones reales
- La exportación binaria `pdf-lib` usa fuentes estándar WinAnsi y no incrusta imágenes remotas Markdown.
