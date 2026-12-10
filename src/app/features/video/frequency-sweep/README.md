# Frequency Sweep (`frequency-sweep`)

## Propósito
Frequency Sweep A tone gliding from low to high, test speakers and hearing

## Ficha técnica
- **ID:** `frequency-sweep`
- **Dominio:** `video`
- **Ruta:** `/#/tool/frequency-sweep`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `frequency-sweep.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `frequency-sweep.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
