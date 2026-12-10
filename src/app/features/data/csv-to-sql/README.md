# CSV to SQL INSERT (`csv-to-sql`)

## Propósito
CSV CSV to SQL INSERT INSERT statements (and CREATE TABLE) from CSV

## Ficha técnica
- **ID:** `csv-to-sql`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-to-sql`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-to-sql.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-to-sql.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
