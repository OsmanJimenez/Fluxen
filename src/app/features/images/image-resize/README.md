# Redimensionar imágenes (`image-resize`)

## Propósito
Ajusta ancho, alto o escala porcentual y compara visualmente el resultado.

## Ficha técnica
- **ID:** `image-resize`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-resize`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `jpg`, `png`, `webp`
- **Formatos de salida:** `png`, `jpg`, `webp`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Ancho objetivo (px, 0 = automático)** (`width`, tipo `number`, valor por defecto: `1280`)
- **Alto objetivo (px, 0 = automático)** (`height`, tipo `number`, valor por defecto: `0`)
- **Escala porcentual (si ancho y alto = 0)** (`scalePercent`, tipo `range`, valor por defecto: `100`, unidad: %)
- **Mantener relación de aspecto** (`keepAspectRatio`, tipo `boolean`, valor por defecto: `true`)
- **Formato de salida** (`targetFormat`, tipo `select`, valor por defecto: `keep`)
- **Calidad** (`quality`, tipo `range`, valor por defecto: `90`, unidad: %)

## Estructura de la feature
- `image-resize.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-resize.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Ampliar imágenes pequeñas puede suavizar detalles finos.
