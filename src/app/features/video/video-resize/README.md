# Resize Video (`video-resize`)

## Propósito
Video Resize Video Scale a video down to any size

## Ficha técnica
- **ID:** `video-resize`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-resize`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `video-resize.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-resize.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
