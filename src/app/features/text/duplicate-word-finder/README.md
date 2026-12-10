# Duplicate Word Finder (`duplicate-word-finder`)

## Propósito
Text Duplicate Word Finder Overused words and accidental doubles like “the the”

## Ficha técnica
- **ID:** `duplicate-word-finder`
- **Dominio:** `text`
- **Ruta:** `/#/tool/duplicate-word-finder`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `duplicate-word-finder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `duplicate-word-finder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
