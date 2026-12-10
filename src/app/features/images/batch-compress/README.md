# Batch Compressor (`batch-compress`)

Compresor masivo local para reducir el peso de múltiples imágenes simultáneamente a WebP o JPEG y empaquetarlas en un archivo ZIP.

## Funcionalidad real

- **Compresión por lotes en Canvas:** aplica calidad uniforme y tope opcional de ancho a todas las imágenes en cola.
- **Reporte por archivo:** muestra dimensiones y ahorro de peso (`original → comprimido`) para cada imagen.
- **Exportación ZIP:** descarga el lote completo en `fluxen-compressed-batch.zip` o archivo por archivo.

## Estructura del Vertical Slice

- `batch-compress.definition.ts` — Registro y carga diferida.
- `batch-compress.logic.ts` — `normalizeBatchQuality` y `compressBatchItem`.
- `batch-compress.component.ts` / `.html` / `.scss` — Controles de compresión masiva + `ImageBatchRunnerComponent`.
- `batch-compress.spec.ts` — Pruebas de normalización de calidad de lote.

## Limitaciones reales

- El procesamiento es secuencial en memoria del navegador para evitar picos excesivos de RAM con carpetas muy grandes.
