# Color Extractor (`color-extractor`)

Extractor real de colores dominantes de cualquier imagen mediante cuantización de píxeles en Canvas, con copia directa de valores HEX, RGB y porcentaje de cobertura.

## Funcionalidad real

- **Análisis real de píxeles:** muestrea la imagen en Canvas, agrupa píxeles opacos en cubetas RGB de 4 bits por canal, calcula centroides y deduplica tonos perceptualmente cercanos.
- **Muestras accesibles:** calcula automáticamente contraste de texto claro u oscuro sobre cada tarjeta de color.
- **Cantidad ajustable (`3–10`):** actualiza los colores extraídos en vivo.

## Estructura del Vertical Slice

- `color-extractor.definition.ts` — Registro y carga diferida.
- `color-extractor.logic.ts` — `extractDominantColorsFromRgba` y `extractColorsFromImageFile`.
- `color-extractor.component.ts` / `.html` / `.scss` — Vista previa + grilla de muestras copiables.
- `color-extractor.spec.ts` — Pruebas de frecuencia dominante e ignorado de píxeles transparentes.

## Limitaciones reales

- Para optimizar velocidad, muestrea la imagen reescalada a un máximo de `120px` por lado antes de cuantizar.
