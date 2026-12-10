# PDF Font Inspector (`pdf-fonts`)

## Propósito
PDF PDF Font Inspector Which fonts are used, embedded or substituted

## Ficha técnica
- **ID:** `pdf-fonts`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-fonts`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-fonts.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-fonts.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
