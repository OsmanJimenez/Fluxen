# PDF Structure Inspector (`pdf-structure`)

Consolida la estructura completa de un PDF (versión, páginas, campos de formulario, metadatos, fuentes y espacios de color) en un reporte JSON copiable.

## Qué hace esta feature
- Combina inspección binaria con análisis de catálogo `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-structure.definition.ts`, `pdf-structure.logic.ts`, `pdf-structure.component.{ts,html,scss}`, `pdf-structure.spec.ts`.

## Limitaciones reales
- Los PDFs cifrados con contraseña de apertura no pueden abrirse sin clave.
