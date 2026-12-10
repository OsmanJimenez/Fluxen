# JSON to TypeScript (`json-to-typescript`)

Infiere interfaces TypeScript `readonly` anidadas a partir de cualquier payload JSON de muestra.

## Archivos de la slice
- `json-to-typescript.definition.ts`, `json-to-typescript.logic.ts`, `json-to-typescript.component.{ts,html,scss}`, `json-to-typescript.spec.ts`.

## Limitaciones reales
- Infiere el tipo de arreglos homogéneos a partir del primer elemento.
