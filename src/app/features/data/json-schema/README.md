# JSON Schema Generator (`json-schema`)

Infiere un esquema JSON Schema Draft 2020-12 (`type`, `properties`, `required`, `items`) a partir de cualquier ejemplo JSON.

## Archivos de la slice
- `json-schema.definition.ts`, `json-schema.logic.ts`, `json-schema.component.{ts,html,scss}`, `json-schema.spec.ts`.

## Limitaciones reales
- Infiere el esquema de elementos de arreglos a partir del primer elemento de muestra.
