# Excel (XLSX) a PDF (`excel-to-pdf`)

## Propósito
Lee hojas y celdas de libros Excel (.xlsx) y las presenta como tablas limpias en PDF.

## Ficha técnica
- **ID:** `excel-to-pdf`
- **Dominio:** `office`
- **Ruta:** `/#/tool/excel-to-pdf`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `structural`
- **Formatos de entrada:** `xlsx`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `excel-to-pdf.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `excel-to-pdf.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Solo admite formato .xlsx (OpenXML).
