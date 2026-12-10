# Page Organizer (`pdf-organizer`)

Organizador interactivo de páginas PDF que permite reordenar, rotar (+90°), duplicar o eliminar páginas individuales antes de exportar.

## Qué hace esta feature
- Inspecciona todas las páginas del PDF y aplica el plan completo de organización en una sola pasada con `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-organizer.definition.ts`, `pdf-organizer.logic.ts`, `pdf-organizer.component.{ts,html,scss}`, `pdf-organizer.spec.ts`.

## Limitaciones reales
- Opera sobre la estructura de páginas del PDF sin renderizar miniaturas rasterizadas de gran peso.
