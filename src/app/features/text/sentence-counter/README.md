# Sentence Counter (`sentence-counter`)

## Propósito
Text Sentence Counter Sentences, average length and readability

## Ficha técnica
- **ID:** `sentence-counter`
- **Dominio:** `text`
- **Ruta:** `/#/tool/sentence-counter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `sentence-counter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `sentence-counter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
