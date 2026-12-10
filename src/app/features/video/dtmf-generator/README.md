# DTMF Tone Generator (`dtmf-generator`)

## Propósito
DTMF Tone Generator Telephone keypad tones for any number

## Ficha técnica
- **ID:** `dtmf-generator`
- **Dominio:** `video`
- **Ruta:** `/#/tool/dtmf-generator`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `dtmf-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `dtmf-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
