# JPG to WebP (`jpg-to-webp`)

Conversor dedicado de fotografías `.jpg`/`.jpeg` a `.webp` con control de calidad y procesamiento individual o por lotes en ZIP.

## Funcionalidad real

- **Codificación WebP nativa:** convierte fotografías JPEG a `image/webp` con calidad configurable (`20–100%`).
- **Comparativa de peso por archivo:** muestra tamaño original vs. tamaño WebP resultante en cada tarjeta.
- **Descarga individual o ZIP:** empaqueta múltiples archivos localmente sin subir imágenes a ningún servidor.

## Estructura del Vertical Slice

- `jpg-to-webp.definition.ts` — Registro y carga diferida.
- `jpg-to-webp.logic.ts` — `clampWebpQuality` y `convertJpgToWebp`.
- `jpg-to-webp.component.ts` / `.html` / `.scss` — Control de calidad WebP + `ImageBatchRunnerComponent`.
- `jpg-to-webp.spec.ts` — Pruebas de normalización de calidad WebP.

## Limitaciones reales

- Los metadatos EXIF de la fotografía JPEG original se eliminan al recodificar mediante Canvas.
