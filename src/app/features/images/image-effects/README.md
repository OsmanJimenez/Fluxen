# Image Effects (`image-effects`)

Estudio unificado de 8 efectos creativos sobre píxeles RGBA (`Duotone`, `Posterize`, `Threshold`, `Solarize`, `Invertir`, `Sepia`, `Pixelado` y `Viñeta`) con control de intensidad.

## Funcionalidad real

- **Procesamiento real de píxeles:** ejecuta cada algoritmo directamente sobre `ImageData` en Canvas 2D y previsualiza en tiempo real.
- **Exportación PNG:** descarga la imagen procesada localmente.

## Estructura del Vertical Slice

- `image-effects.definition.ts` — Registro y carga diferida.
- `image-effects.logic.ts` — `ARTISTIC_EFFECTS`, `applyArtisticEffectRgba` y `renderArtisticEffect`.
- `image-effects.component.ts` / `.html` / `.scss` — Estudio visual de efectos.
- `image-effects.spec.ts` — Pruebas de inversión y umbralización de píxeles.

## Limitaciones reales

- Para controles avanzados específicos de convolución (bordes, relieve, boceto o trama halftone), usa las herramientas dedicadas individuales de cada efecto.
