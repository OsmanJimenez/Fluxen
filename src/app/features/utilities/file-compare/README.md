# File Compare (`file-compare`)

## Propósito
File Compare Check whether two files are byte-for-byte identical

## Ficha técnica
- **ID:** `file-compare`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/file-compare`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `file-compare.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `file-compare.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
