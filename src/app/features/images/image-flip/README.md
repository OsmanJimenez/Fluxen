# Image Flipper (`image-flip`)

## Propósito
Image Image Flipper Mirror an image horizontally or vertically

## Ficha técnica
- **ID:** `image-flip`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-flip`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Eje de volteo** (`direction`, tipo `select`, valor por defecto: `horizontal`)

## Estructura de la feature
- `image-flip.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-flip.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
