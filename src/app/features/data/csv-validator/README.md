# CSV Validator (`csv-validator`)

## Propósito
CSV CSV Validator Find ragged rows, duplicate headers and parse errors

## Ficha técnica
- **ID:** `csv-validator`
- **Dominio:** `data`
- **Ruta:** `/#/tool/csv-validator`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `csv-validator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `csv-validator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
