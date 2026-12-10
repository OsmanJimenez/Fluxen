# X / Twitter Post Image (1600×900) (`x-post-image`)

## Propósito
Image X / Twitter Post Image (1600×900) In-feed images that don’t get cropped

## Ficha técnica
- **ID:** `x-post-image`
- **Dominio:** `social`
- **Ruta:** `/#/tool/x-post-image`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `x-post-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `x-post-image.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
