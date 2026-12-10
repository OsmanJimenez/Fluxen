# Batch Image Processor (`batch-images`)

Procesador por lotes todo-en-uno que combina redimensionado, rotación, conversión de formato, compresión y prefijo de renombrado en un único archivo ZIP.

## Funcionalidad real

- **Pipeline combinado:** aplica en una sola pasada de Canvas el ancho máximo, rotación (`0°/90°/180°/270°`), formato (`webp`/`jpg`/`png`), calidad y prefijo de archivo.
- **Empaquetado local ZIP:** genera `fluxen-batch-images.zip` con todas las imágenes transformadas.

## Estructura del Vertical Slice

- `batch-images.definition.ts` — Registro y carga diferida.
- `batch-images.logic.ts` — `buildBatchOutputFileName`, `buildBatchImagesSpec` y `processBatchImagePipeline`.
- `batch-images.component.ts` / `.html` / `.scss` — Controles combinados + `ImageBatchRunnerComponent`.
- `batch-images.spec.ts` — Pruebas de prefijo sanitizado y especificación de transformación.

## Limitaciones reales

- Aplica la misma configuración uniforme a todas las imágenes del lote.
