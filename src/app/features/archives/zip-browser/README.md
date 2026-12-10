# Archive Browser (`zip-browser`)

## Propósito
ZIP archive Archive Browser Look inside ZIP files without extracting

## Ficha técnica
- **ID:** `zip-browser`
- **Dominio:** `archives`
- **Ruta:** `/#/tool/zip-browser`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `zip-browser.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `zip-browser.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
