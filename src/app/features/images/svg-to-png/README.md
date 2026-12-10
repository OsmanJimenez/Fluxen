# SVG to PNG (`svg-to-png`)

## Propósito
SVG SVG to PNG Rasterize SVG at any size

## Ficha técnica
- **ID:** `svg-to-png`
- **Dominio:** `images`
- **Ruta:** `/#/tool/svg-to-png`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `svg-to-png.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `svg-to-png.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
