# JSON Diff (`json-diff`)

## Propósito
JSON JSON Diff Compare two JSON documents, key order ignored

## Ficha técnica
- **ID:** `json-diff`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-diff`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-diff.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-diff.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
