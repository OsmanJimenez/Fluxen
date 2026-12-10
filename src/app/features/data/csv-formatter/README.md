# CSV Formatter (`csv-formatter`)

Normaliza el entrecomillado, recorte de celdas y saltos de línea (LF o CRLF) de cualquier CSV.

## Archivos de la slice
- `csv-formatter.definition.ts`, `csv-formatter.logic.ts`, `csv-formatter.component.{ts,html,scss}`, `csv-formatter.spec.ts`.

## Limitaciones reales
- Utiliza serialización RFC 4180 mediante `papaparse`.
