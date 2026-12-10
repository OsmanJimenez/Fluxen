# Image Dimensions (`image-dimensions`)

Inspector instantáneo de dimensiones de imagen que calcula resolución en píxeles, relación de aspecto simplificada, megapíxeles, orientación y tamaños físicos de impresión.

## Funcionalidad real

- **Análisis completo:** decodifica la imagen localmente y muestra `width × height`, proporción simplificada por MCD (p. ej. `16:9`), megapíxeles, peso y tipo MIME.
- **Equivalencias de impresión:** calcula dimensiones físicas en centímetros a `300 DPI`, `150 DPI` y `72 DPI`.
- **Exportación JSON:** permite copiar el reporte completo en un clic.

## Estructura del Vertical Slice

- `image-dimensions.definition.ts` — Registro y carga diferida.
- `image-dimensions.logic.ts` — `buildDimensionsReport` e `inspectImageDimensions`.
- `image-dimensions.component.ts` / `.html` / `.scss` — Vista previa + tarjetas de métricas.
- `image-dimensions.spec.ts` — Pruebas de proporción MCD, megapíxeles y centímetros de impresión.

## Limitaciones reales

- Inspecciona las dimensiones de píxeles decodificadas; para metadatos de cámara EXIF y GPS utiliza `image-metadata`.
