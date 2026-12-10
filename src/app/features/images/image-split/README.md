# Image Splitter (`image-split`)

## Propósito
Image Image Splitter Cut an image into a grid of tiles

## Ficha técnica
- **ID:** `image-split`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-split`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Filas** (`rows`, tipo `number`, valor por defecto: `2`)
- **Columnas** (`columns`, tipo `number`, valor por defecto: `2`)

## Estructura de la feature
- `image-split.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-split.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
