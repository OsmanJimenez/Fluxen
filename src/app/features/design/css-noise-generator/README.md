# CSS Noise Generator (`css-noise-generator`)

Generador de texturas de grano y ruido sutil en CSS mediante un SVG inline mínimo con filtro `<feTurbulence>` codificado como Data URL.

## Funcionalidad real

- **Dos generadores SVG:** `fractalNoise` (grano orgánico fino) y `turbulence` (textura más marcada).
- **Controles en vivo:** frecuencia base (`0.1–2.0`), octavas (`1–6`), opacidad, tamaño de mosaico (`100–400px`), color de superficie y `stitchTiles` para repetición continua sin costuras.
- **CSS autocontenido:** exporta `.noise-surface` con `background-image: url("data:image/svg+xml,...")` sin archivos externos.

## Estructura del Vertical Slice

- `css-noise-generator.definition.ts` — Registro y carga diferida.
- `css-noise-generator.logic.ts` — `buildNoiseSvg`, `encodeSvgDataUrl` y `buildNoiseOutput`.
- `css-noise-generator.component.ts` / `.html` / `.scss` — Estudio visual de ruido CSS.
- `css-noise-generator.spec.ts` — Pruebas de generación `<feTurbulence>` y codificación Data URL.

## Limitaciones reales

- Los filtros SVG `feTurbulence` pueden renderizarse con ligeras diferencias de suavizado entre motores Chromium, Gecko y WebKit.
