# Batch Rotate (`batch-rotate`)

## Propósito
Image Batch Rotate Rotate or flip many images at once

## Ficha técnica
- **ID:** `batch-rotate`
- **Dominio:** `images`
- **Ruta:** `/#/tool/batch-rotate`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Ángulo de rotación** (`angle`, tipo `select`, valor por defecto: `90`)

## Estructura de la feature
- `batch-rotate.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `batch-rotate.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
