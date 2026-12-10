# EXIF Viewer (`exif-viewer`)

## Propósito
Image EXIF Viewer See exactly what your photos reveal

## Ficha técnica
- **ID:** `exif-viewer`
- **Dominio:** `security`
- **Ruta:** `/#/tool/exif-viewer`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `exif-viewer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `exif-viewer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
