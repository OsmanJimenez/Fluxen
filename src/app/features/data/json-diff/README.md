# JSON Diff (`json-diff`)

Compara semánticamente dos documentos JSON ignorando el orden de claves y listando rutas `added`, `removed` y `changed`.

## Archivos de la slice
- `json-diff.definition.ts`, `json-diff.logic.ts`, `json-diff.component.{ts,html,scss}`, `json-diff.spec.ts`.

## Limitaciones reales
- Compara arreglos por índice posicional.
