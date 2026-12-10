# Remove Pages by Range (`pdf-delete-blank`)

## Propósito
PDF Remove Pages by Range Drop page ranges like 2-4, 9

## Ficha técnica
- **ID:** `pdf-delete-blank`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-delete-blank`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-delete-blank.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-delete-blank.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- La detección automática de páginas en blanco requiere análisis completo de píxeles por página en worker dedicado.
