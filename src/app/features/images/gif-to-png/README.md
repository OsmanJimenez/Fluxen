# GIF to PNG (`gif-to-png`)

Conversor dedicado de archivos `.gif` a `.png` sin pérdida, individual o por lotes en ZIP.

## Funcionalidad real

- **Extracción directa a PNG:** decodifica el archivo `.gif` en Canvas preservando transparencia binaria y exporta a PNG.
- **Lotes locales:** convierte múltiples GIF en una sola operación y permite descargar en `.zip`.

## Estructura del Vertical Slice

- `gif-to-png.definition.ts` — Registro y carga diferida.
- `gif-to-png.logic.ts` — `buildGifPngName` y `convertGifToPng`.
- `gif-to-png.component.ts` / `.html` / `.scss` — Interfaz con `ImageBatchRunnerComponent`.
- `gif-to-png.spec.ts` — Pruebas de extensión y contrato PNG.

## Limitaciones reales

- En archivos GIF animados, Canvas decodifica y exporta el primer fotograma estático (la extracción multifotograma está documentada como bloqueada en `gif-frames` por requerir decodificador GIF dedicado).
