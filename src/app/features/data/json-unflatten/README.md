# JSON Unflatten (`json-unflatten`)

Reconstruye objetos y arreglos JSON anidados a partir de claves planas separadas por punto (`a.b`, `arr.0`).

## Archivos de la slice
- `json-unflatten.definition.ts`, `json-unflatten.logic.ts`, `json-unflatten.component.{ts,html,scss}`, `json-unflatten.spec.ts`.

## Limitaciones reales
- Segmentos puramente numéricos reconstruyen arreglos JavaScript.
