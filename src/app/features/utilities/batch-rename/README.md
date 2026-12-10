# Batch Rename (`batch-rename`)

## Propósito
Batch Rename Rename many files with patterns, then download as ZIP

## Ficha técnica
- **ID:** `batch-rename`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/batch-rename`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Prefijo de renombrado** (`prefix`, tipo `text`, valor por defecto: `fluxen-`)

## Estructura de la feature
- `batch-rename.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `batch-rename.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
