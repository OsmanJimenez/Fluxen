# Extract PDF Images (`pdf-images`)

## Propósito
PDF Extract PDF Images Save the images embedded inside a PDF

## Ficha técnica
- **ID:** `pdf-images`
- **Dominio:** `images`
- **Ruta:** `/#/tool/pdf-images`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-images.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-images.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
