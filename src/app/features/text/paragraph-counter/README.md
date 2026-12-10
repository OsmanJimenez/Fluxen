# Paragraph Counter (`paragraph-counter`)

## Propósito
Text Paragraph Counter How many paragraphs, words per paragraph

## Ficha técnica
- **ID:** `paragraph-counter`
- **Dominio:** `text`
- **Ruta:** `/#/tool/paragraph-counter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `paragraph-counter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `paragraph-counter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
