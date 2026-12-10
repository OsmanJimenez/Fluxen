# Stopwatch (`stopwatch`)

## Propósito
Stopwatch Precise stopwatch with lap times

## Ficha técnica
- **ID:** `stopwatch`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/stopwatch`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `stopwatch.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `stopwatch.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
