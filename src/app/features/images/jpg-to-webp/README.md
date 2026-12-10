# JPG to WebP (`jpg-to-webp`)

## Propósito
Image JPG to WebP Convert JPG images to WebP, one or many

## Ficha técnica
- **ID:** `jpg-to-webp`
- **Dominio:** `images`
- **Ruta:** `/#/tool/jpg-to-webp`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `jpg-to-webp.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `jpg-to-webp.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
