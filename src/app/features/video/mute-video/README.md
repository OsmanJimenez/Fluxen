# Remove Audio from Video (`mute-video`)

## Propósito
Video Remove Audio from Video A silent copy of your video

## Ficha técnica
- **ID:** `mute-video`
- **Dominio:** `video`
- **Ruta:** `/#/tool/mute-video`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `mute-video.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `mute-video.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
