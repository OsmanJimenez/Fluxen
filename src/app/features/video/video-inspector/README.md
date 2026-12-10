# Video Metadata (`video-inspector`)

## Propósito
Video Video Metadata Duration, resolution and frame preview

## Ficha técnica
- **ID:** `video-inspector`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-inspector`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `video-inspector.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-inspector.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
