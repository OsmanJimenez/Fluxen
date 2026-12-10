# Batch Resize (`batch-resize`)

Redimensionador masivo local para escalar decenas de imágenes a la vez por ancho proporcional, alto proporcional, porcentaje o tamaño exacto.

## Funcionalidad real

- **4 modos de redimensionado:** por ancho, por alto, por porcentaje (`10–200%`) o dimensiones exactas.
- **Calidad alta en Canvas:** reescala cada imagen con suavizado de alta calidad y exporta a WebP, PNG o JPG.
- **Descarga ZIP:** empaqueta todas las imágenes redimensionadas en `fluxen-batch-resized.zip`.

## Estructura del Vertical Slice

- `batch-resize.definition.ts` — Registro y carga diferida.
- `batch-resize.logic.ts` — `buildBatchResizeSpec`, `previewBatchResizeDimensions` y `resizeBatchItem`.
- `batch-resize.component.ts` / `.html` / `.scss` — Controles de redimensionado + `ImageBatchRunnerComponent`.
- `batch-resize.spec.ts` — Pruebas de cálculo para los 4 modos de ajuste.

## Limitaciones reales

- El modo «Dimensiones exactas» estira la imagen si la relación de aspecto difiere; para recortar sin deformar usa `batch-crop`.
