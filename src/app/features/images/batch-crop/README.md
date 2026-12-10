# Batch Crop to Ratio (`batch-crop`)

## Propósito
Image Batch Crop to Ratio Crop many images to 1:1, 4:5, 16:9 and more

## Ficha técnica
- **ID:** `batch-crop`
- **Dominio:** `images`
- **Ruta:** `/#/tool/batch-crop`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Inicio X (%)** (`cropX`, tipo `range`, valor por defecto: `10`, unidad: %)
- **Inicio Y (%)** (`cropY`, tipo `range`, valor por defecto: `10`, unidad: %)
- **Ancho (%)** (`cropWidth`, tipo `range`, valor por defecto: `80`, unidad: %)
- **Alto (%)** (`cropHeight`, tipo `range`, valor por defecto: `80`, unidad: %)

## Estructura de la feature
- `batch-crop.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `batch-crop.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
