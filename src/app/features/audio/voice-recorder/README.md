# Voice Recorder (`voice-recorder`)

## Propósito
Voice Recorder Record audio from your microphone, save as WebM/M4A or WAV

## Ficha técnica
- **ID:** `voice-recorder`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/voice-recorder`
- **Arquetipo:** `recorder`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `voice-recorder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `voice-recorder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
