# Pitch Shifter (`audio-pitch`)

## Propósito
Audio · Video Pitch Shifter Shift pitch up or down in semitones, keeping the length

## Ficha técnica
- **ID:** `audio-pitch`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-pitch`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `audio-pitch.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-pitch.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
