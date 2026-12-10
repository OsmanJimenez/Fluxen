# Crop PDF (`pdf-crop`)

## Propósito
PDF Crop PDF Trim page margins, with automatic white-space detection

## Ficha técnica
- **ID:** `pdf-crop`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-crop`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Recorte por borde (pt)** (`cropMarginPt`, tipo `range`, valor por defecto: `36`, unidad: pt)

## Estructura de la feature
- `pdf-crop.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-crop.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
