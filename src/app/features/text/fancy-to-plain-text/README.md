# Fancy Text to Plain Text (`fancy-to-plain-text`)

## Propósito
Text Fancy Text to Plain Text Turn Unicode-styled text back into normal letters

## Ficha técnica
- **ID:** `fancy-to-plain-text`
- **Dominio:** `text`
- **Ruta:** `/#/tool/fancy-to-plain-text`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `fancy-to-plain-text.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `fancy-to-plain-text.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
