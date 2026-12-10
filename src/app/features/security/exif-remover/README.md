# EXIF Remover (`exif-remover`)

Eliminador de metadatos EXIF, ubicación GPS y datos de cámara para una o varias imágenes en lote, 100 % local.

## Qué hace esta feature
- Re-renderiza cada imagen en un `HTMLCanvasElement` limpio para descartar segmentos `APP1/EXIF`, `GPS`, `XMP` y chunks `tEXt` de PNG.
- Conserva el formato original (`jpg`, `webp`, `png`) y permite ajustar la calidad de re-codificación para formatos con pérdida (60 %–100 %).
- Permite descargar cada imagen limpia (`*-no-exif.<ext>`) o todas juntas en un `.zip`.

## Archivos de la slice
- `exif-remover.definition.ts`: definición y manifiesto lazy.
- `exif-remover.logic.ts`: resolución de formato, nombrado y sanitización mediante `transformImageCanvas`.
- `exif-remover.component.{ts,html,scss}`: control de calidad y procesamiento por lotes con `fx-image-batch-runner`.
- `exif-remover.spec.ts`: pruebas de inferencia de formato y nombrado determinista.

## Limitaciones reales
- La re-codificación en Canvas en JPEG/WebP implica una nueva compresión con pérdida según la calidad elegida; para evitar pérdidas en PNG se mantiene salida lossless.
