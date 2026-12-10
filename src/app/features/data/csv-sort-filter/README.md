# Sort & Filter Data (`csv-sort-filter`)

## Propósito
CSV Sort & Filter Data Sort by any column and filter rows instantly

## Ficha técnica
- **ID:** `csv-sort-filter`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-sort-filter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-sort-filter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-sort-filter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
