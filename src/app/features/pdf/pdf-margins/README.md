# Add Margins to PDF (`pdf-margins`)

## Propósito
Add white space around pages for binding or notes

## Ficha técnica
- **ID:** `pdf-margins`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-margins`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Margen adicional (pt)** (`marginPt`, tipo `range`, valor por defecto: `36`, unidad: pt)

## Estructura de la feature
- `pdf-margins.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-margins.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
