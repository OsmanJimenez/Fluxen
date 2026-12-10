# Image Rotator (`image-rotate`)

## Propósito
Image Image Rotator Rotate, flip and straighten images

## Ficha técnica
- **ID:** `image-rotate`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-rotate`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Ángulo de rotación** (`angle`, tipo `select`, valor por defecto: `90`)

## Estructura de la feature
- `image-rotate.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-rotate.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `image-rotate.processor.ts` / `image-rotate.logic.ts` — Lógica de dominio desacoplada y pura.
- `image-rotate.spec.ts` — Pruebas unitarias y semánticas específicas de la feature.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
