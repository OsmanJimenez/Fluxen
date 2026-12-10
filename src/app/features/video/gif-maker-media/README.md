# Images to GIF (`gif-maker-media`)

## Propósito
Image Images to GIF Turn a set of images into an animated GIF

## Ficha técnica
- **ID:** `gif-maker-media`
- **Dominio:** `video`
- **Ruta:** `/#/tool/gif-maker-media`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `gif-maker-media.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `gif-maker-media.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- La codificación de GIF animado desde video requiere un codificador GIF dedicado.
