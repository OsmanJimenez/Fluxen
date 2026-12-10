# CSV Analyzer (`csv-analyzer`)

Analiza columnas CSV infiriendo tipos (`number`, `boolean`, `date`, `string`), valores únicos, celdas faltantes, media, mediana, mínimo/máximo y valores atípicos mediante rango intercuartílico (IQR).

## Archivos de la slice
- `csv-analyzer.definition.ts`, `csv-analyzer.logic.ts`, `csv-analyzer.component.{ts,html,scss}`, `csv-analyzer.spec.ts`.

## Limitaciones reales
- Detección de outliers aplicada mediante regla clásica `1.5 × IQR` en columnas numéricas.
