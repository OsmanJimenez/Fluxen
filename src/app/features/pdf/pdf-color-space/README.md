# PDF Color Space Inspector (`pdf-color-space`)

## Propósito
PDF PDF Color Space Inspector Image color spaces (RGB, CMYK, gray) and annotation types

## Ficha técnica
- **ID:** `pdf-color-space`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-color-space`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-color-space.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-color-space.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
