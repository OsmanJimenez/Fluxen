# Markdown Diff (`markdown-diff`)

## Propósito
Markdown · Text Markdown Diff Compare two Markdown documents line by line

## Ficha técnica
- **ID:** `markdown-diff`
- **Dominio:** `text`
- **Ruta:** `/#/tool/markdown-diff`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `markdown-diff.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `markdown-diff.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
