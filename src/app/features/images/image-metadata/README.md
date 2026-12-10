# Image Metadata (`image-metadata`)

## Propósito
Image Image Metadata Inspect EXIF, camera, GPS and dimensions

## Ficha técnica
- **ID:** `image-metadata`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-metadata`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-metadata.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-metadata.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
