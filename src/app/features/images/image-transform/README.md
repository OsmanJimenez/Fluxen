# Rotate, Flip & Crop (Batch) (`image-transform`)

## Propósito
Image Rotate, Flip & Crop (Batch) Rotate, flip, crop to a ratio and frame, one image or hundreds

## Ficha técnica
- **ID:** `image-transform`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-transform`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-transform.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-transform.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
