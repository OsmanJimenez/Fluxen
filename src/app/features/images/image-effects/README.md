# Image Effects (`image-effects`)

## Propósito
Image Image Effects 21 effects: duotone, halftone, sketch, emboss, edges, posterize and more

## Ficha técnica
- **ID:** `image-effects`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-effects`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-effects.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-effects.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
