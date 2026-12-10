# Batch Compressor (`batch-compress`)

## Propósito
Image Batch Compressor Compress a whole folder of images

## Ficha técnica
- **ID:** `batch-compress`
- **Dominio:** `images`
- **Ruta:** `/#/tool/batch-compress`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `batch-compress.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `batch-compress.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
