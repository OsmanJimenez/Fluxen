# Video Frame Extractor (`video-frames`)

## Propósito
Video Frame Extractor 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `video-frames`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-frames`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `video-frames.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-frames.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
