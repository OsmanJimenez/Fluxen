# Merge Front & Back Scans (`pdf-interleave`)

Intercala un PDF de anversos (páginas impares) con un PDF de reversos (páginas pares) para reconstruir documentos escaneados a doble cara.

## Qué hace esta feature
- Soporta invertir automáticamente el archivo de reversos (escáneres de bandeja simple) para producir la secuencia exacta `1, 2, 3, 4...`.

## Archivos de la slice
- `pdf-interleave.definition.ts`, `pdf-interleave.logic.ts`, `pdf-interleave.component.{ts,html,scss}`, `pdf-interleave.spec.ts`.

## Limitaciones reales
- Si ambos archivos tienen distinto número de páginas, las páginas sobrantes se añaden al final del documento.
