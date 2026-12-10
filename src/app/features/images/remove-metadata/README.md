# Remove Metadata (`remove-metadata`)

Eliminador de metadatos EXIF, GPS, XMP, IPTC y chunks textuales para proteger la privacidad antes de compartir imágenes.

## Funcionalidad real

- **Limpieza garantizada por decodificación de píxeles:** dibuja los píxeles puros sobre un lienzo limpio y recodifica en el formato original (`jpg` al 95%, `webp` al 95% o `png` sin pérdida), eliminando cualquier segmento APP1/EXIF, GPS o `tEXt`.
- **Soporte individual y por lotes:** procesa múltiples fotos en cola y permite descarga individual o `.zip`.

## Estructura del Vertical Slice

- `remove-metadata.definition.ts` — Registro y carga diferida.
- `remove-metadata.logic.ts` — `inferCleanFormat`, `buildCleanFileName` y `stripImageMetadata`.
- `remove-metadata.component.ts` / `.html` / `.scss` — Banner de privacidad + `ImageBatchRunnerComponent`.
- `remove-metadata.spec.ts` — Pruebas de inferencia de formato y renombrado limpio.

## Limitaciones reales

- En archivos JPEG, la recodificación vía Canvas aplica una nueva pasada de compresión al 95% de calidad (no realiza *lossless binary segment stripping*).
