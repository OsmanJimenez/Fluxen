# PDF Page Size & Orientation (`pdf-page-dimensions`)

## Propósito
PDF PDF Page Size & Orientation Exact size, paper name, rotation and boxes for every page

## Ficha técnica
- **ID:** `pdf-page-dimensions`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-page-dimensions`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-page-dimensions.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-page-dimensions.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
