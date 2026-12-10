# TSV to CSV (`tsv-to-csv`)

## Propósito
CSV · Text TSV to CSV Tab-separated to comma-separated, with correct quoting

## Ficha técnica
- **ID:** `tsv-to-csv`
- **Dominio:** `data`
- **Ruta:** `/#/tool/tsv-to-csv`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `tsv-to-csv.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `tsv-to-csv.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
