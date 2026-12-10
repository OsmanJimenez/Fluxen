# Image Cropper (`image-crop`)

## Propósito
Image Image Cropper Crop to any aspect ratio, then export

## Ficha técnica
- **ID:** `image-crop`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-crop`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Inicio X (%)** (`cropX`, tipo `range`, valor por defecto: `10`, unidad: %)
- **Inicio Y (%)** (`cropY`, tipo `range`, valor por defecto: `10`, unidad: %)
- **Ancho de recorte (%)** (`cropWidth`, tipo `range`, valor por defecto: `80`, unidad: %)
- **Alto de recorte (%)** (`cropHeight`, tipo `range`, valor por defecto: `80`, unidad: %)

## Estructura de la feature
- `image-crop.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-crop.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `image-crop.processor.ts` / `image-crop.logic.ts` — Lógica de dominio desacoplada y pura.
- `image-crop.spec.ts` — Pruebas unitarias y semánticas específicas de la feature.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
