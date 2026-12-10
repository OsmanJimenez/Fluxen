# PDF Booklet Maker (`pdf-booklet`)

Impone automáticamente un PDF en pliegos de cuadernillo grapado al centro (`saddle-stitch`) sobre hojas A4 apaisadas.

## Qué hace esta feature
- Completa automáticamente con páginas en blanco hasta el siguiente múltiplo de 4 y empareja las caras (`[N, 1]`, `[2, N-1]`, ...).

## Archivos de la slice
- `pdf-booklet.definition.ts`, `pdf-booklet.logic.ts`, `pdf-booklet.component.{ts,html,scss}`, `pdf-booklet.spec.ts`.

## Limitaciones reales
- Para imprimir correctamente, configura la impresora en modo doble cara con giro por el borde corto.
