# Image Viewer (`image-viewer`)

## Propósito
Image Image Viewer Zoom, pan and flip through images with the keyboard

## Ficha técnica
- **ID:** `image-viewer`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-viewer`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-viewer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-viewer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
