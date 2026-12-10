# Encrypt Text (`encrypt-text`)

## Propósito
Text Encrypt Text Turn a message into password-protected Base64

## Ficha técnica
- **ID:** `encrypt-text`
- **Dominio:** `text`
- **Ruta:** `/#/tool/encrypt-text`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `encrypt-text.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `encrypt-text.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
