# Batch Converter (`batch-convert`)

Conversor masivo que unifica múltiples imágenes de formatos mixtos (PNG, JPG, WebP, AVIF, BMP, GIF) hacia un único formato de salida en ZIP.

## Funcionalidad real

- **Unificación de formato:** selecciona PNG, WebP o JPG y convierte toda la cola en una sola pasada.
- **Controles contextuales:** oculta la calidad en PNG sin pérdida y muestra selector de fondo mate únicamente cuando el destino es JPG.
- **Empaquetado ZIP:** genera `fluxen-batch-convert.zip` localmente en el navegador.

## Estructura del Vertical Slice

- `batch-convert.definition.ts` — Registro y carga diferida.
- `batch-convert.logic.ts` — `resolveBatchConvertName` y `convertBatchItem`.
- `batch-convert.component.ts` / `.html` / `.scss` — Controles de conversión masiva + `ImageBatchRunnerComponent`.
- `batch-convert.spec.ts` — Pruebas de mapeo de nombres de archivo.

## Limitaciones reales

- Soporta los formatos de entrada decodificables por el navegador del usuario.
