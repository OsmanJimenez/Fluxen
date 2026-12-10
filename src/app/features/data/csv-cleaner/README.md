# CSV Cleaner (`csv-cleaner`)

## Propósito
Trim, dedupe, rename, split and convert columns

## Ficha técnica
- **ID:** `csv-cleaner`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-cleaner`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-cleaner.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-cleaner.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
