# Image Watermark (`image-watermark`)

Estampador local de marcas de agua textuales en mosaico diagonal repetido o en esquinas configurables, compatible con una o múltiples imágenes en ZIP.

## Funcionalidad real

- **5 modos de ubicación:** Mosaico diagonal repetido (con ángulo ajustable `-60°` a `+60°`), centro y esquinas.
- **Control total:** texto, tamaño de fuente, opacidad y color.
- **Procesamiento por lotes:** estampa múltiples fotos y exporta en `fluxen-watermarked.zip`.

## Estructura del Vertical Slice

- `image-watermark.definition.ts` — Registro y carga diferida.
- `image-watermark.logic.ts` — `resolveWatermarkAnchor` y `applyWatermarkToFile`.
- `image-watermark.component.ts` / `.html` / `.scss` — Controles de marca de agua + `ImageBatchRunnerComponent`.
- `image-watermark.spec.ts` — Pruebas de anclaje en esquinas y centro.

## Limitaciones reales

- Estampa marcas de agua de texto; no incorpora todavía superposición de logotipos PNG externos.
