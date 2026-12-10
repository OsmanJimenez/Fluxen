# JSON Studio (`json-studio`)

## Propósito
JSON JSON Studio Format, validate, explore and convert JSON

## Ficha técnica
- **ID:** `json-studio`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-studio`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-studio.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-studio.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
