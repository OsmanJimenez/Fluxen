# Add Caption to Image (`add-caption`)

## Propósito
Image Add Caption to Image A clean caption bar above or below an image

## Ficha técnica
- **ID:** `add-caption`
- **Dominio:** `images`
- **Ruta:** `/#/tool/add-caption`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `add-caption.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `add-caption.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
