# AVIF to PNG (`avif-to-png`)

## Propósito
Image AVIF to PNG Convert AVIF images to PNG, one or many

## Ficha técnica
- **ID:** `avif-to-png`
- **Dominio:** `images`
- **Ruta:** `/#/tool/avif-to-png`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `avif-to-png.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `avif-to-png.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
