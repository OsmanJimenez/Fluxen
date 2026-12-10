# PDF Page Size & Orientation (`pdf-page-dimensions`)

Inspecciona página por página las dimensiones exactas en puntos y milímetros, el nombre estándar del papel, la orientación y el ángulo de rotación.

## Qué hace esta feature
- Convierte puntos PDF (`72 pt = 25.4 mm`) tomando en cuenta la rotación de cada página.

## Archivos de la slice
- `pdf-page-dimensions.definition.ts`, `pdf-page-dimensions.logic.ts`, `pdf-page-dimensions.component.{ts,html,scss}`, `pdf-page-dimensions.spec.ts`.

## Limitaciones reales
- Muestra medidas efectivas de la caja de página (`MediaBox`/`CropBox`).
