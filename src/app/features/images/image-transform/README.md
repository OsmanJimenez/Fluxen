# Rotate, Flip & Crop (Batch) (`image-transform`)

Transformador geométrico combinado que aplica rotación (`0°/90°/180°/270°`), espejo horizontal/vertical y recorte centrado por proporción en una o múltiples imágenes.

## Funcionalidad real

- **Transformación unificada:** combina recorte por relación de aspecto, rotación ortogonal y volteo en una sola pasada de Canvas.
- **Descarga individual o ZIP:** empaqueta el lote transformado localmente.

## Estructura del Vertical Slice

- `image-transform.definition.ts` — Registro y carga diferida.
- `image-transform.logic.ts` — `buildImageTransformSpec` y `runImageTransformItem`.
- `image-transform.component.ts` / `.html` / `.scss` — Barra de transformaciones + `ImageBatchRunnerComponent`.
- `image-transform.spec.ts` — Pruebas del contrato combinado de transformación.

## Limitaciones reales

- El recorte se aplica centrado automáticamente; para encuadre manual usa `image-crop`.
