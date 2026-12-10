# Color Extractor (`color-extractor`)

## Propósito
Image Color Extractor Pull the dominant colors out of an image

## Ficha técnica
- **ID:** `color-extractor`
- **Dominio:** `images`
- **Ruta:** `/#/tool/color-extractor`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `color-extractor.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `color-extractor.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
