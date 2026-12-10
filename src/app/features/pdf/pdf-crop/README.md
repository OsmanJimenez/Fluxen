# Crop PDF (`pdf-crop`)

Recorta los márgenes superior, derecho, inferior e izquierdo (en puntos PDF, `72 pt = 1 in`) actualizando `CropBox` y `MediaBox` en todas las páginas.

## Qué hace esta feature
- Ajusta la caja visible real de cada página con `@cantoo/pdf-lib` validando que la página resultante mantenga un tamaño mínimo útil.

## Archivos de la slice
- `pdf-crop.definition.ts`, `pdf-crop.logic.ts`, `pdf-crop.component.{ts,html,scss}`, `pdf-crop.spec.ts`.

## Limitaciones reales
- El recorte oculta la región exterior vía `CropBox`/`MediaBox` sin borrar flujos vectoriales fuera de la caja (no sustituye una censura irreversible).
