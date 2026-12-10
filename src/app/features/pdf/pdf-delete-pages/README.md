# Delete Pages (`pdf-delete-pages`)

Elimina páginas o rangos concretos de un PDF conservando intacto el resto del documento.

## Qué hace esta feature
- Interpreta rangos (`1, 4-5`), valida que quede al menos una página restante y exporta el nuevo PDF con `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-delete-pages.definition.ts`, `pdf-delete-pages.logic.ts`, `pdf-delete-pages.component.{ts,html,scss}`, `pdf-delete-pages.spec.ts`.

## Limitaciones reales
- Impide generar un PDF vacío de 0 páginas.
