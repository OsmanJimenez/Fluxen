# JSON to SQL INSERT (`json-to-sql`)

Convierte arreglos de objetos JSON en sentencias `INSERT INTO` SQL con escape de comillas y soporte para `NULL`, booleanos y números.

## Archivos de la slice
- `json-to-sql.definition.ts`, `json-to-sql.logic.ts`, `json-to-sql.component.{ts,html,scss}`, `json-to-sql.spec.ts`.

## Limitaciones reales
- Sanitiza nombres de tabla y columna a caracteres alfanuméricos y guion bajo.
