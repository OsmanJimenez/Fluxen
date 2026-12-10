# Reorder Pages (`pdf-reorder`)

Reorganiza las páginas de un PDF siguiendo cualquier secuencia personalizada (`3, 1, 2`, rangos ascendentes o descendentes).

## Qué hace esta feature
- Detecta automáticamente el total de páginas al abrir el PDF y reconstruye el documento en el orden exacto indicado con `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-reorder.definition.ts`, `pdf-reorder.logic.ts`, `pdf-reorder.component.{ts,html,scss}`, `pdf-reorder.spec.ts`.

## Limitaciones reales
- Rechaza índices fuera del rango real de páginas del documento.
