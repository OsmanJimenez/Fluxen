# Compare PDFs (`pdf-compare`)

## Propósito
PDF Compare PDFs Side-by-side, overlay, blink and difference views with per-page change scores

## Ficha técnica
- **ID:** `pdf-compare`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-compare`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-compare.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-compare.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
