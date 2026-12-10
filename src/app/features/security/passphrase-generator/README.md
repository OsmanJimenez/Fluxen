# Passphrase Generator (`passphrase-generator`)

## Propósito
Passphrase Generator Memorable multi-word passphrases

## Ficha técnica
- **ID:** `passphrase-generator`
- **Dominio:** `security`
- **Ruta:** `/#/tool/passphrase-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `passphrase-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `passphrase-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
