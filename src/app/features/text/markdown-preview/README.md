# Markdown Preview (`markdown-preview`)

## Propósito
Markdown Markdown Preview Render a Markdown file full-width

## Ficha técnica
- **ID:** `markdown-preview`
- **Dominio:** `text`
- **Ruta:** `/#/tool/markdown-preview`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `markdown-preview.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `markdown-preview.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
