# Base32 Encode / Decode (`base32-encoder`)

## Propósito
Text Base32 Encode / Decode RFC 4648 Base32 (used by TOTP secrets)

## Ficha técnica
- **ID:** `base32-encoder`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/base32-encoder`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `base32-encoder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `base32-encoder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
