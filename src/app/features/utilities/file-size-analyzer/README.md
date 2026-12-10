# File Size Analyzer (`file-size-analyzer`)

## Propósito
File Size Analyzer See what takes up space in a folder

## Ficha técnica
- **ID:** `file-size-analyzer`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/file-size-analyzer`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `file-size-analyzer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `file-size-analyzer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
