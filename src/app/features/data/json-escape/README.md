# JSON Escape (`json-escape`)

## Propósito
JSON JSON Escape Turn text into a JSON string literal

## Ficha técnica
- **ID:** `json-escape`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-escape`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-escape.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-escape.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
