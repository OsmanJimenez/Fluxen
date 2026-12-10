# Convertir video (`video-convert`)

## Propósito
Reproduce tu video original, convierte localmente entre MP4 y WebM con Mediabunny y compara el resultado.

## Ficha técnica
- **ID:** `video-convert`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-convert`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `mp4`, `webm`, `mov`, `mkv`
- **Formatos de salida:** `mp4`, `webm`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Contenedor de salida** (`targetFormat`, tipo `select`, valor por defecto: `mp4`)
- **Eliminar pista de audio** (`discardAudio`, tipo `boolean`, valor por defecto: `false`)

## Estructura de la feature
- `video-convert.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-convert.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Requiere soporte de WebCodecs en el navegador (Chrome, Edge, Safari moderno).
