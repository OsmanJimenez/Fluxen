# Add Page Numbers (`pdf-page-numbers`)

## Propósito
PDF Add Page Numbers Number pages with your choice of format and position

## Ficha técnica
- **ID:** `pdf-page-numbers`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-page-numbers`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-page-numbers.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-page-numbers.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
