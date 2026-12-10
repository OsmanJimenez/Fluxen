# JSON Unflatten (`json-unflatten`)

## Propósito
JSON JSON Unflatten Dot-path keys back to nested JSON

## Ficha técnica
- **ID:** `json-unflatten`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-unflatten`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-unflatten.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-unflatten.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
