# JSON a CSV (`json-to-csv`)

## Propósito
Inspecciona archivos JSON formateados y exporta colecciones de objetos a formato tabular CSV.

## Ficha técnica
- **ID:** `json-to-csv`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-to-csv`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `structural`
- **Formatos de entrada:** `json`
- **Formatos de salida:** `csv`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Delimitador** (`delimiter`, tipo `select`, valor por defecto: `,`)

## Estructura de la feature
- `json-to-csv.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-to-csv.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- El archivo debe contener JSON válido (arreglo de objetos u objeto raíz).
