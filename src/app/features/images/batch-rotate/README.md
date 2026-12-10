# Batch Rotate (`batch-rotate`)

Herramienta por lotes para rotar (`0°`, `90°`, `180°`, `270°`) y/o voltear horizontal y verticalmente múltiples imágenes en una sola pasada.

## Funcionalidad real

- **Rotación ortogonal exacta:** intercambia automáticamente ancho y alto en rotaciones de `90°` y `270°`.
- **Volteo combinable:** permite añadir espejo horizontal y/o vertical al mismo tiempo.
- **Exportación ZIP:** descarga todas las imágenes transformadas en `fluxen-batch-rotated.zip`.

## Estructura del Vertical Slice

- `batch-rotate.definition.ts` — Registro y carga diferida.
- `batch-rotate.logic.ts` — `rotatedDimensions` y `rotateBatchItem`.
- `batch-rotate.component.ts` / `.html` / `.scss` — Controles de rotación/espejo + `ImageBatchRunnerComponent`.
- `batch-rotate.spec.ts` — Pruebas de intercambio de dimensiones por ángulo.

## Limitaciones reales

- Soporta rotaciones exactas en múltiplos de `90°` sin bordes vacíos; para ángulos libres en una imagen usa `image-rotate`.
