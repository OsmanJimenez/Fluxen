# Column Splitter (`csv-split-column`)

## Propósito
CSV Column Splitter Split one column into several by a delimiter

## Ficha técnica
- **ID:** `csv-split-column`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-split-column`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-split-column.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-split-column.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
