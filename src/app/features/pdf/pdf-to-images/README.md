# PDF a imágenes (`pdf-to-images`)

## Propósito
Previsualiza tu documento, elige qué páginas exportar y ajusta escala y calidad con PDF.js local.

## Ficha técnica
- **ID:** `pdf-to-images`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-to-images`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `png`, `jpg`, `webp`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Formato de imagen** (`format`, tipo `select`, valor por defecto: `png`)
- **Escala de renderizado** (`scale`, tipo `range`, valor por defecto: `1.5`, unidad: x)
- **Calidad (JPG / WebP)** (`quality`, tipo `range`, valor por defecto: `90`, unidad: %)

## Estructura de la feature
- `pdf-to-images.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-to-images.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Documentos extensos a escala 3x consumen más memoria RAM en el dispositivo.
