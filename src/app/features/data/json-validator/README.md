# JSON Validator (`json-validator`)

Valida sintaxis JSON RFC 8259 en tiempo real reportando el conteo de claves o la línea y columna exacta del error de parseo.

## Archivos de la slice
- `json-validator.definition.ts`, `json-validator.logic.ts`, `json-validator.component.{ts,html,scss}`, `json-validator.spec.ts`.

## Limitaciones reales
- La extracción de línea/columna depende del formato de mensaje de `JSON.parse` del motor JS del navegador.
