# JSON Unescape (`json-unescape`)

Decodifica cadenas JSON escapadas (`\n`, `\t`, `\"`, `\uXXXX`) de vuelta a texto legible.

## Archivos de la slice
- `json-unescape.definition.ts`, `json-unescape.logic.ts`, `json-unescape.component.{ts,html,scss}`, `json-unescape.spec.ts`.

## Limitaciones reales
- Reporta error explícito si la secuencia de escape JSON está malformada.
