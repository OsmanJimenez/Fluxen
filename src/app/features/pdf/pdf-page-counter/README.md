# PDF Page Counter (`pdf-page-counter`)

## Propósito
PDF PDF Page Counter How many pages: plus paper sizes and orientation

## Ficha técnica
- **ID:** `pdf-page-counter`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-page-counter`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-page-counter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-page-counter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
