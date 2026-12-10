# Image Combiner (`image-combine`)

## Propósito
Image Image Combiner Join images side by side or stacked

## Ficha técnica
- **ID:** `image-combine`
- **Dominio:** `images`
- **Ruta:** `/#/tool/image-combine`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `image-combine.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-combine.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
