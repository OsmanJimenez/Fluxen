# Missing Value Analyzer (`csv-missing`)

## Propósito
Find empty cells per column at a glance

## Ficha técnica
- **ID:** `csv-missing`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-missing`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-missing.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-missing.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
