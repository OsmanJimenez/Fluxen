# Stitch Images (Side by Side) (`screenshot-stitch-horizontal`)

Une dos o más capturas o imágenes de izquierda a derecha en una sola composición horizontal, con controles para reordenar antes de exportar.

## Funcionalidad real

- **Reordenamiento horizontal:** botones `←` y `→` por imagen para ajustar la secuencia antes de generar el lienzo final.
- **Composición Canvas:** soporta separación entre capturas (`0–60px`), alineación vertical (`start`/`center`/`end`), color de fondo y exportación PNG/WebP/JPG.

## Estructura del Vertical Slice

- `screenshot-stitch-horizontal.definition.ts` — Registro y carga diferida.
- `screenshot-stitch-horizontal.logic.ts` — `computeHorizontalStitchSize` y `stitchHorizontal`.
- `screenshot-stitch-horizontal.component.ts` / `.html` / `.scss` — Cola reordenable + vista previa.
- `screenshot-stitch-horizontal.spec.ts` — Pruebas de cálculo de ancho total y alto máximo.

## Limitaciones reales

- No realiza alineación automática por detección de solapamiento de píxeles; une las imágenes secuencialmente con la separación configurada.
