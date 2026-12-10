# Extract Pages (`pdf-extract`)

## Propósito
PDF Extract Pages Pick pages and save them as a new PDF

## Ficha técnica
- **ID:** `pdf-extract`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-extract`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-extract.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-extract.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
