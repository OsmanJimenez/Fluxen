# XLSX a CSV (`xlsx-to-csv`)

## Propósito
Previsualiza las hojas y filas de un libro Excel localmente y exporta la hoja seleccionada o todas a CSV.

## Ficha técnica
- **ID:** `xlsx-to-csv`
- **Dominio:** `data`
- **Ruta:** `/#/tool/xlsx-to-csv`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `structural`
- **Formatos de entrada:** `xlsx`
- **Formatos de salida:** `csv`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Hojas a exportar** (`sheetMode`, tipo `select`, valor por defecto: `selected`)
- **Delimitador** (`delimiter`, tipo `select`, valor por defecto: `,`)

## Estructura de la feature
- `xlsx-to-csv.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `xlsx-to-csv.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Solo admite libros modernos .xlsx (OpenXML).
