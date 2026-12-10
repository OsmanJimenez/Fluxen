# CSV to TSV (`csv-to-tsv`)

## Propósito
CSV CSV to TSV Comma-separated to tab-separated

## Ficha técnica
- **ID:** `csv-to-tsv`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-to-tsv`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-to-tsv.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-to-tsv.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
