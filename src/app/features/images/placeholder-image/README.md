# Placeholder Image Generator (`placeholder-image`)

## Propósito
Placeholder Image Generator Dummy images of any size as PNG, JPG, WebP or SVG

## Ficha técnica
- **ID:** `placeholder-image`
- **Dominio:** `images`
- **Ruta:** `/#/tool/placeholder-image`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `placeholder-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `placeholder-image.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
