# Change Video Speed (`video-speed`)

## Propósito
Video Change Video Speed Speed up or slow down a video (audio pitch is kept)

## Ficha técnica
- **ID:** `video-speed`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-speed`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `video-speed.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-speed.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
