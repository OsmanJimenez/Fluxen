# JSON Viewer (`json-viewer`)

## Propósito
JSON JSON Viewer Collapsible tree view for large documents

## Ficha técnica
- **ID:** `json-viewer`
- **Dominio:** `data`
- **Ruta:** `/#/tool/json-viewer`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `json-viewer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `json-viewer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
