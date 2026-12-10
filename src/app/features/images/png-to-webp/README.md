# PNG to WebP (`png-to-webp`)

Conversor dedicado de imágenes `.png` a `.webp` preservando transparencia alfa y reduciendo peso para sitios web.

## Funcionalidad real

- **Transparencia alfa preservada:** a diferencia de JPEG, WebP mantiene el canal alfa de logos, iconos y capturas PNG.
- **Control de calidad (`20–100%`):** ajusta la compresión WebP según fidelidad deseada.
- **Procesamiento por lotes:** convierte múltiples PNG y descarga individualmente o en `.zip`.

## Estructura del Vertical Slice

- `png-to-webp.definition.ts` — Registro y carga diferida.
- `png-to-webp.logic.ts` — `clampPngWebpQuality` y `convertPngToWebp`.
- `png-to-webp.component.ts` / `.html` / `.scss` — Controles WebP + `ImageBatchRunnerComponent`.
- `png-to-webp.spec.ts` — Pruebas de validación de calidad WebP.

## Limitaciones reales

- El navegador codifica en WebP con pérdida configurable (`canvas.toBlob('image/webp', q)`); el modo WebP estrictamente *lossless* no está expuesto por la API estándar de Canvas.
