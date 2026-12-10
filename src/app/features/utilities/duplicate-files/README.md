# Duplicate File Finder (`duplicate-files`)

## Propósito
Duplicate File Finder Find identical files by content hash

## Ficha técnica
- **ID:** `duplicate-files`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/duplicate-files`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `duplicate-files.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `duplicate-files.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
