# Image Filters (`image-filters`)

## Propósito
Image Image Filters Apply film looks like Noir, Warm and Matte

## Ficha técnica
- **ID:** `image-filters`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-filters`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-filters.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-filters.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
