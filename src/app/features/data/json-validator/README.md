# JSON Validator (`json-validator`)

## Propósito
JSON JSON Validator Find syntax errors with exact line and column

## Ficha técnica
- **ID:** `json-validator`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-validator`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-validator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-validator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
