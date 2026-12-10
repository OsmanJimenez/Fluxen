# Image to Base64 (`image-to-base64`)

## Propósito
Image Image to Base64 Encode an image as a Base64 data URI for HTML or CSS

## Ficha técnica
- **ID:** `image-to-base64`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-to-base64`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-to-base64.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-to-base64.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
