# Convertir imágenes (`image-convert`)

## Propósito
Detecta el formato original automáticamente y convierte a WebP, JPG o PNG con comparación visual antes/después.

## Ficha técnica
- **ID:** `image-convert`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-convert`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `webp`, `jpg`, `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Formato de salida** (`targetFormat`, tipo `select`, valor por defecto: `webp`)
- **Calidad (WebP / JPG)** (`quality`, tipo `range`, valor por defecto: `85`, unidad: %)
- **Fondo para transparencia (solo JPG)** (`backgroundColor`, tipo `select`, valor por defecto: `#ffffff`)
- **Ancho opcional (px, 0 = original)** (`width`, tipo `number`, valor por defecto: `0`)
- **Alto opcional (px, 0 = original)** (`height`, tipo `number`, valor por defecto: `0`)
- **Mantener relación de aspecto** (`keepAspectRatio`, tipo `boolean`, valor por defecto: `true`)

## Estructura de la feature
- `image-convert.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-convert.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- JPG no admite transparencia; las zonas transparentes se rellenan con el color elegido.
- Los metadatos EXIF no se copian al recodificar con Canvas.
