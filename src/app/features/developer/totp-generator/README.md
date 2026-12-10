# 2FA Code Generator (TOTP) (`totp-generator`)

## Propósito
2FA Code Generator (TOTP) Live authenticator codes from a secret or otpauth:// link, plus setup QR codes

## Ficha técnica
- **ID:** `totp-generator`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/totp-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `totp-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `totp-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
