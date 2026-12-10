# BMP to PNG (`bmp-to-png`)

## Propósito
Image BMP to PNG Convert BMP images to PNG, one or many

## Ficha técnica
- **ID:** `bmp-to-png`
- **Dominio:** `images`
- **Ruta:** `/#/tool/bmp-to-png`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `bmp-to-png.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `bmp-to-png.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
