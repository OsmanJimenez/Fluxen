# CSV to SQL INSERT (`csv-to-sql`)

Genera sentencias `CREATE TABLE` e `INSERT INTO` estándar SQL a partir de un CSV, escapando comillas simples y tipando columnas numéricas/booleanas.

## Archivos de la slice
- `csv-to-sql.definition.ts`, `csv-to-sql.logic.ts`, `csv-to-sql.component.{ts,html,scss}`, `csv-to-sql.spec.ts`.

## Limitaciones reales
- Emite tipos ANSI SQL genéricos (`TEXT`, `NUMERIC`, `BOOLEAN`).
