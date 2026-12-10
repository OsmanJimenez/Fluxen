# Image Dimensions (`image-dimensions`)

## Propósito
Image Image Dimensions Width, height, aspect ratio and megapixels

## Ficha técnica
- **ID:** `image-dimensions`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-dimensions`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-dimensions.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-dimensions.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
