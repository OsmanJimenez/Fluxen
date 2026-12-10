# Missing Value Analyzer (`csv-missing`)

Identifica celdas vacías o solo con espacios por columna y calcula el porcentaje de valores faltantes en un CSV.

## Archivos de la slice
- `csv-missing.definition.ts`, `csv-missing.logic.ts`, `csv-missing.component.{ts,html,scss}`, `csv-missing.spec.ts`.

## Limitaciones reales
- Considera faltante toda celda vacía tras `trim()`.
