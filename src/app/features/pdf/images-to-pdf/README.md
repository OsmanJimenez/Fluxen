# Imágenes a PDF (`images-to-pdf`)

## Propósito
Agrupa imágenes PNG, JPG o WebP en un documento PDF multipágina con vista previa del resultado.

## Ficha técnica
- **ID:** `images-to-pdf`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/images-to-pdf`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Tamaño de página** (`pageSize`, tipo `select`, valor por defecto: `fit`)
- **Orientación (solo A4)** (`orientation`, tipo `select`, valor por defecto: `portrait`)
- **Margen (pt)** (`margin`, tipo `range`, valor por defecto: `24`, unidad: pt)
- **Nombre del PDF** (`outputName`, tipo `text`, valor por defecto: `imagenes.pdf`)

## Estructura de la feature
- `images-to-pdf.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `images-to-pdf.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Las imágenes WebP se convierten a PNG antes de incrustarse en el PDF.
