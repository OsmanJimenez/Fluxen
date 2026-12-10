# Duplicate Row Finder (`csv-duplicates`)

Cuenta filas exactamente duplicadas en un CSV y genera la versión deduplicada preservando la primera aparición.

## Archivos de la slice
- `csv-duplicates.definition.ts`, `csv-duplicates.logic.ts`, `csv-duplicates.component.{ts,html,scss}`, `csv-duplicates.spec.ts`.

## Limitaciones reales
- Compara filas completas con distinción de mayúsculas/minúsculas.
