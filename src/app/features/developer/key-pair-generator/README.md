# Key Pair Generator (`key-pair-generator`)

## Propósito
Key Pair Generator Ed25519, RSA and ECDSA keys as OpenSSH, PEM and JWK

## Ficha técnica
- **ID:** `key-pair-generator`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/key-pair-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `key-pair-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `key-pair-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
