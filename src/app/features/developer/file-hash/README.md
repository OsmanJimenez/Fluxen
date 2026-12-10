# File Hash / Checksum (`file-hash`)

## Propósito
File Hash / Checksum SHA-256, SHA-384, SHA-512 and SHA-1 of any file, verify downloads

## Ficha técnica
- **ID:** `file-hash`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/file-hash`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `file-hash.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `file-hash.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
