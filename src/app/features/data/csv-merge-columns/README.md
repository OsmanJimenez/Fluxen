# Column Merger (`csv-merge-columns`)

## Propósito
CSV Column Merger Join columns into one with a separator

## Ficha técnica
- **ID:** `csv-merge-columns`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-merge-columns`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-merge-columns.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-merge-columns.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
