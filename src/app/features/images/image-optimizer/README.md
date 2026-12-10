# Image Optimizer (`image-optimizer`)

## Propósito
Image Image Optimizer One-click WebP optimization for the web

## Ficha técnica
- **ID:** `image-optimizer`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-optimizer`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-optimizer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-optimizer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
