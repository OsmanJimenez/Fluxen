# Batch Resize (`batch-resize`)

## Propósito
Image Batch Resize Resize dozens of images at once

## Ficha técnica
- **ID:** `batch-resize`
- **Dominio:** `images`
- **Ruta:** `/#/tool/batch-resize`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `batch-resize.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `batch-resize.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
