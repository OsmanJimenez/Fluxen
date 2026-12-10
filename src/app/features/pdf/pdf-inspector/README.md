# PDF Metadata (`pdf-inspector`)

## Propósito
PDF PDF Metadata View and edit title, author and document info

## Ficha técnica
- **ID:** `pdf-inspector`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-inspector`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-inspector.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-inspector.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
