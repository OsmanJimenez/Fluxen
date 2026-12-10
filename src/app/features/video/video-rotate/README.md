# Rotate / Flip Video (`video-rotate`)

## Propósito
Video Rotate / Flip Video Turn a sideways video upright or mirror it

## Ficha técnica
- **ID:** `video-rotate`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-rotate`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `video-rotate.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-rotate.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
