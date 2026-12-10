# Convertir imágenes (`image-convert`)

Conversor universal de imágenes entre PNG, JPG y WebP con soporte individual o por lotes (descarga ZIP), control de calidad, fondo mate para JPG y límite opcional de ancho.

## Funcionalidad real

- **Tres formatos de salida:** WebP, PNG sin pérdida y JPG (con color de fondo configurable para reemplazar transparencias).
- **Lotes locales:** convierte una o múltiples imágenes en cola y empaqueta el lote en un `.zip` local con `@zip.js/zip.js`.
- **Redimensionamiento opcional:** limita el ancho máximo manteniendo proporción durante la conversión.

## Estructura del Vertical Slice

- `image-convert.definition.ts` — Registro y carga diferida.
- `image-convert.logic.ts` — `buildConvertedFileName` y `convertImageFile`.
- `image-convert.component.ts` / `.html` / `.scss` — Barra de opciones + `ImageBatchRunnerComponent`.
- `image-convert.spec.ts` — Pruebas de renombrado de extensiones y contrato de conversión.

## Limitaciones reales

- Los formatos de entrada soportados dependen de los decodificadores nativos del navegador (PNG, JPG, WebP, GIF, BMP y AVIF en navegadores compatibles).
