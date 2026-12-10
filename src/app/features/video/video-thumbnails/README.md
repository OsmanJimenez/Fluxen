# Video Thumbnails (`video-thumbnails`)

## Propósito
Video Video Thumbnails A grid of evenly spaced thumbnails from a video

## Ficha técnica
- **ID:** `video-thumbnails`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-thumbnails`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `video-thumbnails.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-thumbnails.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
