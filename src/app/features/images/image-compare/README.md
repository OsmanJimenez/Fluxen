# Image Compare (`image-compare`)

Comparador visual de dos imágenes con cortina deslizable antes/después, vista lado a lado y mapa de diferencias píxel a píxel con porcentaje exacto de cambio.

## Funcionalidad real

- **3 modos de comparación:** Deslizador (`clip-path`), Lado a lado y Mapa de diferencias píxel a píxel.
- **Análisis binario de píxeles:** compara cada canal RGBA con tolerancia configurable y resalta los píxeles modificados en magenta, reportando el porcentaje exacto de diferencia.

## Estructura del Vertical Slice

- `image-compare.definition.ts` — Registro y carga diferida.
- `image-compare.logic.ts` — `computePixelDiffRgba` y `generateDiffImage`.
- `image-compare.component.ts` / `.html` / `.scss` — Comparador interactivo de dos imágenes.
- `image-compare.spec.ts` — Pruebas de 0% de diferencia y resaltado magenta en píxeles modificados.

## Limitaciones reales

- Si las dos imágenes tienen distinta resolución, el mapa de diferencias las alinea al tamaño máximo común antes de comparar.
