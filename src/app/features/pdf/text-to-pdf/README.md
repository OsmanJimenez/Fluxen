# Text to PDF (`text-to-pdf`)

## Propósito
Text Text to PDF Turn plain text into a clean, paginated PDF

## Ficha técnica
- **ID:** `text-to-pdf`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/text-to-pdf`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `text-to-pdf.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `text-to-pdf.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
