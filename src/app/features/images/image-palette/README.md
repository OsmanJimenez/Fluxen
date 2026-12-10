# Palette from Image (`image-palette`)

## Propósito
Image Palette from Image Turn a photo into a CSS-ready palette

## Ficha técnica
- **ID:** `image-palette`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-palette`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-palette.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-palette.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
