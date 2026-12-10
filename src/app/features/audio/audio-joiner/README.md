# Audio Joiner (`audio-joiner`)

## Propósito
Audio Audio Joiner Merge several audio files into one, with gaps or crossfades

## Ficha técnica
- **ID:** `audio-joiner`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-joiner`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `audio-joiner.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-joiner.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
