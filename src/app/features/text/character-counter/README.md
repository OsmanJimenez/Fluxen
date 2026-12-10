# Character Counter (`character-counter`)

Cuenta puntos de código Unicode con y sin espacios, bytes UTF-8 reales y palabras.

## Archivos de la slice
- `character-counter.definition.ts`, `character-counter.logic.ts`, `character-counter.component.{ts,html,scss}`, `character-counter.spec.ts`.

## Limitaciones reales
- Cuenta puntos de código Unicode (`Array.from`); emojis compuestos con ZWJ pueden contar más de un punto de código.
