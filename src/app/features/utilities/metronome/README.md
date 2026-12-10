# Metronome (`metronome`)

## Propósito
Metronome Accurate clicks with accents, 30–260 BPM

## Ficha técnica
- **ID:** `metronome`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/metronome`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `metronome.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `metronome.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
