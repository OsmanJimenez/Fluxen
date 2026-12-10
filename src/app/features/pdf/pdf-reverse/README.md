# Reverse Pages (`pdf-reverse`)

Invierte el orden completo de las páginas de un PDF (`N, N-1, ..., 1`) localmente mediante `@cantoo/pdf-lib`.

## Qué hace esta feature
- Copia todas las páginas en orden inverso preservando tamaño, contenido y rotación original.

## Archivos de la slice
- `pdf-reverse.definition.ts`, `pdf-reverse.logic.ts`, `pdf-reverse.component.{ts,html,scss}`, `pdf-reverse.spec.ts`.

## Limitaciones reales
- No modifica PDFs protegidos con contraseña de apertura.
