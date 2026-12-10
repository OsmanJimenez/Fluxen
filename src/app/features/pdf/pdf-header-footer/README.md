# PDF Header & Footer (`pdf-header-footer`)

Agrega encabezados y pies de página dinámicos a todas las páginas de un PDF usando variables `{page}`, `{pages}`, `{date}` y `{filename}`.

## Qué hace esta feature
- Resuelve las variables por página y dibuja el encabezado y pie centrados en los márgenes superior e inferior mediante `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-header-footer.definition.ts`, `pdf-header-footer.logic.ts`, `pdf-header-footer.component.{ts,html,scss}`, `pdf-header-footer.spec.ts`.

## Limitaciones reales
- Usa fuente estándar Helvetica.
