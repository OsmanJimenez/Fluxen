# White / Pink / Brown Noise (`noise-generator`)

## Propósito
White / Pink / Brown Noise Noise for focus, sleep or acoustic testing

## Ficha técnica
- **ID:** `noise-generator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/noise-generator`
- **Arquetipo:** `audio-synth`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `noise-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `noise-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
