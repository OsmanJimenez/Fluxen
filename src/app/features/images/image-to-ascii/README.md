# Image to ASCII Art (`image-to-ascii`)

## Propósito
Image Image to ASCII Art Text art from an image, plain, Unicode blocks or coloured HTML

## Ficha técnica
- **ID:** `image-to-ascii`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-to-ascii`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-to-ascii.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-to-ascii.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
