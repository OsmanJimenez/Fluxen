# Markdown to HTML (`markdown-to-html`)

## Propósito
Markdown Markdown to HTML Convert Markdown to clean, sanitized HTML

## Ficha técnica
- **ID:** `markdown-to-html`
- **Dominio:** `text`
- **Ruta:** `/#/tool/markdown-to-html`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `markdown-to-html.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `markdown-to-html.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
