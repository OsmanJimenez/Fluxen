# Noise Texture Generator (`noise-texture-generator`)

Generador procedimental de texturas de grano y ruido determinista renderizado píxel a píxel sobre Canvas y exportable como PNG.

## Funcionalidad real

- **Síntesis determinista por semilla:** genera ruido monocromático o cromático RGB sobre cualquier color base con intensidad ajustable (`0.04–0.95`).
- **Resolución configurable:** crea mosaicos o texturas de hasta `2048×2048 px` listos para descargar en PNG.

## Estructura del Vertical Slice

- `noise-texture-generator.definition.ts` — Registro y carga diferida.
- `noise-texture-generator.logic.ts` — `generateNoiseRgbaBuffer` y `renderNoiseTexturePng`.
- `noise-texture-generator.component.ts` / `.html` / `.scss` — Vista previa en vivo y controles de grano.
- `noise-texture-generator.spec.ts` — Pruebas de determinismo por semilla e igualdad de canales monocromáticos.

## Limitaciones reales

- Genera ruido blanco uniforme determinista (para ruido CSS ligero basado en SVG `<feTurbulence>` utiliza `css-noise-generator`).
