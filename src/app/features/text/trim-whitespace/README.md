# Trim Whitespace (`trim-whitespace`)

Elimina espacios y tabuladores al inicio y al final de cada línea conservando los espacios internos.

## Archivos de la slice
- `trim-whitespace.definition.ts`, `trim-whitespace.logic.ts`, `trim-whitespace.component.{ts,html,scss}`, `trim-whitespace.spec.ts`.

## Limitaciones reales
- No colapsa espacios múltiples internos (usa `remove-extra-spaces` para ello).
