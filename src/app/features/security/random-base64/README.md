# Random Base64 / Key Generator (`random-base64`)

## Propósito
Random Base64 / Key Generator Secure random bytes as hex, Base64 and Base64URL

## Ficha técnica
- **ID:** `random-base64`
- **Dominio:** `security`
- **Ruta:** `/#/tool/random-base64`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `random-base64.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `random-base64.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
