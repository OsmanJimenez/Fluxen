# Code to Image (`code-to-image`)

## Propósito
Text Code to Image Beautiful highlighted code screenshots for slides and posts

## Ficha técnica
- **ID:** `code-to-image`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/code-to-image`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `code-to-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `code-to-image.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
