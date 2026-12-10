# CSV Analyzer (`csv-analyzer`)

## Propósito
CSV CSV Analyzer Column types, statistics, distributions and outliers

## Ficha técnica
- **ID:** `csv-analyzer`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-analyzer`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-analyzer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-analyzer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
