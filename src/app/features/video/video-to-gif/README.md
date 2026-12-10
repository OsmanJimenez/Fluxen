# Video to GIF (`video-to-gif`)

## Propósito
Video Video to GIF Turn a short clip into an animated GIF

## Ficha técnica
- **ID:** `video-to-gif`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-to-gif`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `video-to-gif.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-to-gif.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- La conversión de video a GIF animado requiere un codificador GIF dedicado.
