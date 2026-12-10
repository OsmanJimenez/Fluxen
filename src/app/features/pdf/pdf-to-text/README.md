# PDF to Text (`pdf-to-text`)

## Propósito
PDF PDF to Text Extract the text layer from every page

## Ficha técnica
- **ID:** `pdf-to-text`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-to-text`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `txt`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-to-text.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-to-text.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
