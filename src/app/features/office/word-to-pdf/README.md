# Word (DOCX) a PDF (`word-to-pdf`)

## Propósito
Extrae párrafos y texto estructurado de archivos .docx para generar un PDF paginado localmente.

## Ficha técnica
- **ID:** `word-to-pdf`
- **Dominio:** `office`
- **Ruta:** `/#/tool/word-to-pdf`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `structural`
- **Formatos de entrada:** `docx`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Tamaño de fuente base (pt)** (`fontSize`, tipo `number`, valor por defecto: `11`)

## Estructura de la feature
- `word-to-pdf.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `word-to-pdf.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Solo admite formato .docx (OpenXML).
