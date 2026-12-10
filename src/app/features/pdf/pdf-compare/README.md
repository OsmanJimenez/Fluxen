# Compare PDFs (`pdf-compare`)

Compara dos documentos PDF página por página analizando cantidad de páginas, dimensiones y rotaciones.

## Qué hace esta feature
- Genera una tabla comparativa por página identificando páginas coincidentes, modificadas o exclusivas de cada documento.

## Archivos de la slice
- `pdf-compare.definition.ts`, `pdf-compare.logic.ts`, `pdf-compare.component.{ts,html,scss}`, `pdf-compare.spec.ts`.

## Limitaciones reales
- Compara estructura y geometría por página; no ejecuta diff visual píxel a píxel de renderizados rasterizados.
