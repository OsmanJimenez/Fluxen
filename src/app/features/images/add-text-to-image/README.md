# Add Text to Image (`add-text-to-image`)

## Propósito
Image Add Text to Image Place text with outline, font and position on a photo

## Ficha técnica
- **ID:** `add-text-to-image`
- **Dominio:** `images`
- **Ruta:** `/#/tool/add-text-to-image`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Texto a insertar** (`text`, tipo `text`, valor por defecto: `Fluxen Studio`)

## Estructura de la feature
- `add-text-to-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `add-text-to-image.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
