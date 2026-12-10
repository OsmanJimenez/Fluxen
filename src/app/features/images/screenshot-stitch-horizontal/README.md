# Stitch Images (Side by Side) (`screenshot-stitch-horizontal`)

## Propósito
Image Stitch Images (Side by Side) Join images left to right

## Ficha técnica
- **ID:** `screenshot-stitch-horizontal`
- **Dominio:** `images`
- **Ruta:** `/#/tool/screenshot-stitch-horizontal`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `screenshot-stitch-horizontal.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `screenshot-stitch-horizontal.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
