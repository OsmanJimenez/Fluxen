# PDF Studio (`pdf-studio`)

Espacio unificado para encadenar múltiples operaciones PDF (rotación, marca de agua, numeración y limpieza de metadatos) en un único paso.

## Qué hace esta feature
- Ejecuta las transformaciones activas sobre el documento cargado con `@cantoo/pdf-lib` y reporta los pasos aplicados.

## Archivos de la slice
- `pdf-studio.definition.ts`, `pdf-studio.logic.ts`, `pdf-studio.component.{ts,html,scss}`, `pdf-studio.spec.ts`.

## Limitaciones reales
- Para edición de páginas individuales o imposición avanzada, utiliza las herramientas dedicadas (`pdf-organizer`, `pdf-n-up`, `pdf-booklet`).
