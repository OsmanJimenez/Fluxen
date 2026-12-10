# CSV Delimiter Converter (`csv-delimiter-converter`)

Autodetecta el delimitador de entrada con `papaparse` y convierte el archivo a coma (`,`), punto y coma (`;`), tabulador (`\t`) o barra vertical (`|`).

## Archivos de la slice
- `csv-delimiter-converter.definition.ts`, `csv-delimiter-converter.logic.ts`, `csv-delimiter-converter.component.{ts,html,scss}`, `csv-delimiter-converter.spec.ts`.

## Limitaciones reales
- Preserva entrecomillado RFC 4180 cuando una celda contiene el nuevo delimitador.
