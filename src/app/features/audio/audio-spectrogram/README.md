# Audio Spectrogram (`audio-spectrogram`)

## Propósito
Audio Audio Spectrogram See frequencies over time; find the dominant pitch

## Ficha técnica
- **ID:** `audio-spectrogram`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-spectrogram`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `audio-spectrogram.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-spectrogram.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
