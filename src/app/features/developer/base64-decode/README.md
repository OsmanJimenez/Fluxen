# Base64 Decoder (`base64-decode`)

## Propósito
Text Base64 Decoder Decode Base64 back to text or a file

## Ficha técnica
- **ID:** `base64-decode`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/base64-decode`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `base64-decode.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `base64-decode.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
