# CSV Cleaner (`csv-cleaner`)

Limpia conjuntos CSV recortando espacios, eliminando filas vacías o duplicadas y normalizando encabezados a `snake_case`.

## Archivos de la slice
- `csv-cleaner.definition.ts`, `csv-cleaner.logic.ts`, `csv-cleaner.component.{ts,html,scss}`, `csv-cleaner.spec.ts`.

## Limitaciones reales
- Deduplicación basada en coincidencia exacta de fila tras aplicar recorte de espacios.
