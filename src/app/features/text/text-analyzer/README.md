# Text Analyzer (`text-analyzer`)

## Propósito
Text · Markdown Text Analyzer Words, sentences, paragraphs, reading time

## Ficha técnica
- **ID:** `text-analyzer`
- **Dominio:** `text`
- **Ruta:** `/#/tool/text-analyzer`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `text-analyzer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `text-analyzer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
