# Batch Crop to Ratio (`batch-crop`)

Recortador masivo que encuadra múltiples imágenes al centro en proporciones estándar (`1:1`, `4:5`, `16:9`, `9:16`, `4:3`, `3:2`) sin distorsión.

## Funcionalidad real

- **Recorte centrado exacto:** calcula el mayor rectángulo inscrito con la relación de aspecto seleccionada centrado en la imagen original.
- **6 proporciones listas:** Cuadrado, Instagram 4:5, Widescreen 16:9, Stories 9:16, Clásico 4:3 y Fotografía 3:2.
- **Exportación ZIP:** descarga todas las imágenes recortadas en `fluxen-batch-cropped.zip`.

## Estructura del Vertical Slice

- `batch-crop.definition.ts` — Registro y carga diferida.
- `batch-crop.logic.ts` — `BATCH_CROP_RATIOS`, `computeBatchCropPreview` y `cropBatchItem`.
- `batch-crop.component.ts` / `.html` / `.scss` — Selector de proporciones + `ImageBatchRunnerComponent`.
- `batch-crop.spec.ts` — Pruebas de cálculo del rectángulo de recorte centrado.

## Limitaciones reales

- El recorte masivo siempre se centra automáticamente; para elegir una región visual personalizada en una foto individual usa `image-crop`.
