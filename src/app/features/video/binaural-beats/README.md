# Binaural Beats (`binaural-beats`)

## Propósito
Binaural Beats Slightly different tones in each ear (headphones)

## Ficha técnica
- **ID:** `binaural-beats`
- **Dominio:** `video`
- **Ruta:** `/#/tool/binaural-beats`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `binaural-beats.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `binaural-beats.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
