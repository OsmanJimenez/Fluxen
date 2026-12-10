# GIF Frame Extractor (`gif-frames`)

## Propósito
Image GIF Frame Extractor Split an animated GIF into individual frames

## Ficha técnica
- **ID:** `gif-frames`
- **Dominio:** `images`
- **Ruta:** `/#/tool/gif-frames`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `gif-frames.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `gif-frames.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- La extracción de fotogramas de GIF animado requiere un demuxer GIF dedicado no instalado en este bundle.
