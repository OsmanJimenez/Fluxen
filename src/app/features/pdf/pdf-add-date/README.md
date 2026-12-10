# Add Date to PDF (`pdf-add-date`)

## Propósito
PDF Add Date to PDF Stamp today’s (or any) date on every page

## Ficha técnica
- **ID:** `pdf-add-date`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-add-date`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-add-date.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-add-date.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
