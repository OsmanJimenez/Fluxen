# Text Cleaner (`text-cleaner`)

Limpieza integral de texto: elimina caracteres invisibles de ancho cero (`ZWSP`, `BOM`), normaliza comillas curvas, colapsa espacios repetidos y limita saltos en blanco consecutivos.

## Archivos de la slice
- `text-cleaner.definition.ts`, `text-cleaner.logic.ts`, `text-cleaner.component.{ts,html,scss}`, `text-cleaner.spec.ts`.

## Limitaciones reales
- Conserva como máximo una línea en blanco entre párrafos.
