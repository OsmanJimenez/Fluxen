# GIF to PNG (`gif-to-png`)

## Propósito
Image GIF to PNG Convert GIF images to PNG, one or many

## Ficha técnica
- **ID:** `gif-to-png`
- **Dominio:** `images`
- **Ruta:** `/#/tool/gif-to-png`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `gif-to-png.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `gif-to-png.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
