# Decrypt Text (`decrypt-text`)

## Propósito
Text Decrypt Text Read a message encrypted with Encrypt Text

## Ficha técnica
- **ID:** `decrypt-text`
- **Dominio:** `text`
- **Ruta:** `/#/tool/decrypt-text`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `decrypt-text.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `decrypt-text.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
