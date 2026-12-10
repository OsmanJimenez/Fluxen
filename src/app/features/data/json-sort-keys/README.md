# JSON Sort Keys (`json-sort-keys`)

## Propósito
JSON JSON Sort Keys Alphabetize keys at every level

## Ficha técnica
- **ID:** `json-sort-keys`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-sort-keys`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-sort-keys.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-sort-keys.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
