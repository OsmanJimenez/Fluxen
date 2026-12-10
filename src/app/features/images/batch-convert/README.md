# Batch Converter (`batch-convert`)

## Propósito
Image Batch Converter Convert many images to one format

## Ficha técnica
- **ID:** `batch-convert`
- **Dominio:** `images`
- **Ruta:** `/#/tool/batch-convert`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `batch-convert.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `batch-convert.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
