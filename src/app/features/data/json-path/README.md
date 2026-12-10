# JSONPath Tester (`json-path`)

Evalúa consultas JSONPath (`$.a.b`, `[*]`, `[0]`, `$..prop`) localmente sobre cualquier documento JSON.

## Archivos de la slice
- `json-path.definition.ts`, `json-path.logic.ts`, `json-path.component.{ts,html,scss}`, `json-path.spec.ts`.

## Limitaciones reales
- Soporta navegación por propiedades, comodines `[*]`, índices `[n]` y descenso recursivo `$..clave`; no evalúa expresiones de filtro arbitrarias `[?(...)]`.
