# Image Watermark (`image-watermark`)

## Propósito
Image Image Watermark Stamp text across one or many images

## Ficha técnica
- **ID:** `image-watermark`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-watermark`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Texto de marca de agua** (`text`, tipo `text`, valor por defecto: `FLUXEN`)
- **Opacidad (%)** (`opacity`, tipo `range`, valor por defecto: `45`, unidad: %)

## Estructura de la feature
- `image-watermark.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-watermark.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
