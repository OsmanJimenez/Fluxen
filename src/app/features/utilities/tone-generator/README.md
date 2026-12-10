# Tone Generator (`tone-generator`)

## Propósito
Tone Generator Sine, square, saw and triangle tones at any frequency

## Ficha técnica
- **ID:** `tone-generator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/tone-generator`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `tone-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `tone-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
