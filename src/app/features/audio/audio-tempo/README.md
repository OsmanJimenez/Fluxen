# Change Tempo (Keep Pitch) (`audio-tempo`)

## Propósito
Audio · Video Change Tempo (Keep Pitch) Faster or slower audio without the chipmunk effect

## Ficha técnica
- **ID:** `audio-tempo`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-tempo`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `audio-tempo.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-tempo.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
