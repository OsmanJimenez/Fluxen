# Pomodoro Timer (`pomodoro-timer`)

## Propósito
Pomodoro Timer Focus and break rounds (25/5/15) with sound

## Ficha técnica
- **ID:** `pomodoro-timer`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/pomodoro-timer`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pomodoro-timer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pomodoro-timer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
