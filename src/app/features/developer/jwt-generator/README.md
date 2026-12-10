# JWT Generator / Signer (`jwt-generator`)

## Propósito
JWT Generator / Signer Sign JWTs with HS256, RS256, PS256, ES256 or EdDSA

## Ficha técnica
- **ID:** `jwt-generator`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/jwt-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `jwt-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `jwt-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
