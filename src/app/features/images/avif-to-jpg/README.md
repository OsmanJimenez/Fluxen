# AVIF to JPG (`avif-to-jpg`)

## Propósito
Image AVIF to JPG Convert AVIF images to JPG, one or many

## Ficha técnica
- **ID:** `avif-to-jpg`
- **Dominio:** `images`
- **Ruta:** `/#/tool/avif-to-jpg`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `avif-to-jpg.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `avif-to-jpg.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
