# PDF Viewer (`pdf-viewer`)

## Propósito
PDF PDF Viewer Fast, private PDF reading with zoom and search

## Ficha técnica
- **ID:** `pdf-viewer`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-viewer`
- **Arquetipo:** `pdf-session`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-viewer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-viewer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
