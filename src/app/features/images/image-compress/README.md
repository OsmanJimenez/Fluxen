# Comprimir imágenes (`image-compress`)

## Propósito
Optimiza una o varias imágenes ajustando calidad, formato y lado máximo con deslizador visual comparativo.

## Ficha técnica
- **ID:** `image-compress`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-compress`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `jpg`, `png`, `webp`
- **Formatos de salida:** `webp`, `jpg`, `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Calidad de compresión** (`quality`, tipo `range`, valor por defecto: `75`, unidad: %)
- **Formato de salida** (`outputFormat`, tipo `select`, valor por defecto: `auto`)
- **Lado máximo opcional (px, 0 = original)** (`maxDimension`, tipo `number`, valor por defecto: `0`)

## Estructura de la feature
- `image-compress.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-compress.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Para PNG fotográficos, exportar a WebP o JPG logra mayor reducción de tamaño.
