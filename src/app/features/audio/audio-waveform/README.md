# Waveform Viewer (`audio-waveform`)

## Propósito
Audio Waveform Viewer Render a waveform image for any audio file

## Ficha técnica
- **ID:** `audio-waveform`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-waveform`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `audio-waveform.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-waveform.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
