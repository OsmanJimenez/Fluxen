# Markdown Editor (`markdown-editor`)

## Propósito
Markdown Editor 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `markdown-editor`
- **Dominio:** `text`
- **Ruta:** `/#/tool/markdown-editor`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `markdown-editor.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `markdown-editor.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
