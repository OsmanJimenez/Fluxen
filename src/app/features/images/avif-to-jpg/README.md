# AVIF to JPG (`avif-to-jpg`)

Conversor dedicado de imágenes `.avif` a `.jpg` (individual o por lotes en ZIP) con control de calidad JPEG y relleno de fondo para transparencias.

## Funcionalidad real

- **Decodificación nativa AVIF:** lee uno o varios archivos `.avif` en el navegador sin subirlos a servidores.
- **Relleno mate configurable:** compone píxeles transparentes sobre el color de fondo elegido antes de codificar a `image/jpeg`.
- **Calidad ajustable (`20–100%`):** permite equilibrar peso y nitidez JPEG.

## Estructura del Vertical Slice

- `avif-to-jpg.definition.ts` — Registro y carga diferida.
- `avif-to-jpg.logic.ts` — `normalizeJpgQuality` y `convertAvifToJpg`.
- `avif-to-jpg.component.ts` / `.html` / `.scss` — Controles JPEG + `ImageBatchRunnerComponent`.
- `avif-to-jpg.spec.ts` — Pruebas de normalización de calidad JPEG.

## Limitaciones reales

- Requiere un navegador con decodificación nativa de AVIF (Chrome 85+, Firefox 93+, Safari 16.4+).
