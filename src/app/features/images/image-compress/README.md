# Comprimir imágenes (`image-compress`)

Compresor local de imágenes con control de calidad, selección de formato (WebP, JPEG, PNG), límite opcional de ancho y comparación visual lado a lado.

## Funcionalidad real

- **Compresión real en Canvas:** decodifica la imagen con `decodeImageFile` y recodifica mediante `canvasToBlob` respetando la calidad configurada (`10–100%`) y el fondo mate para JPEG.
- **Métricas honestas:** muestra peso original, peso resultante y diferencia porcentual real (indicando claramente si una conversión a PNG sin pérdida aumentó el peso).
- **Reducción opcional de resolución:** permite limitar el ancho máximo conservando la relación de aspecto.

## Estructura del Vertical Slice

- `image-compress.definition.ts` — Registro y carga diferida.
- `image-compress.logic.ts` — `computeCompressionSavings`, `computeTargetDimensions`, `formatBytes` y `compressImageFile`.
- `image-compress.component.ts` / `.html` / `.scss` — Estudio de compresión con comparación visual.
- `image-compress.spec.ts` — Pruebas de cálculo de ahorro, crecimiento honesto y escalado proporcional.

## Limitaciones reales

- La compresión WebP/JPEG depende del codificador nativo del navegador; para PNG el navegador no aplica compresión con pérdida (cuantización de paleta).
