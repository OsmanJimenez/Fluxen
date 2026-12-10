# JSON to SQL INSERT (`json-to-sql`)

## Propósito
JSON JSON to SQL INSERT INSERT statements from an array of JSON objects

## Ficha técnica
- **ID:** `json-to-sql`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-to-sql`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-to-sql.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-to-sql.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
