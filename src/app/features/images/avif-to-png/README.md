# AVIF to PNG (`avif-to-png`)

Conversor dedicado de imágenes `.avif` a `.png` sin pérdida (individual o por lotes en ZIP), preservando transparencia alfa.

## Funcionalidad real

- **Sin controles engañosos de calidad:** PNG es un formato sin pérdida, por lo que convierte directamente sin sliders inútiles.
- **Preservación de transparencia:** mantiene el canal alfa completo del AVIF original.
- **Soporte de lotes:** permite convertir múltiples `.avif` y descargarlos juntos en un `.zip`.

## Estructura del Vertical Slice

- `avif-to-png.definition.ts` — Registro y carga diferida.
- `avif-to-png.logic.ts` — `buildAvifPngName` y `convertAvifToPng`.
- `avif-to-png.component.ts` / `.html` / `.scss` — Interfaz directa con `ImageBatchRunnerComponent`.
- `avif-to-png.spec.ts` — Pruebas de extensión y contrato PNG.

## Limitaciones reales

- Requiere soporte nativo del navegador para decodificar AVIF.
