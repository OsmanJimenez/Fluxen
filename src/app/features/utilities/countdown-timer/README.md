# Countdown (`countdown-timer`)

## Propósito
Countdown Live countdown to (or time since) any date

## Ficha técnica
- **ID:** `countdown-timer`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/countdown-timer`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `countdown-timer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `countdown-timer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
