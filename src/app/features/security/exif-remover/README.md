# EXIF Remover (`exif-remover`)

## Propósito
Image EXIF Remover Remove location and camera data from photos

## Ficha técnica
- **ID:** `exif-remover`
- **Dominio:** `security`
- **Ruta:** `/#/tool/exif-remover`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `exif-remover.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `exif-remover.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
