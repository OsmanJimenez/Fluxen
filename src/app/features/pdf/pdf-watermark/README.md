# Add Watermark (`pdf-watermark`)

## Propósito
PDF Add Watermark Stamp text diagonally across pages

## Ficha técnica
- **ID:** `pdf-watermark`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-watermark`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Texto de marca de agua** (`text`, tipo `text`, valor por defecto: `CONFIDENCIAL`)

## Estructura de la feature
- `pdf-watermark.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-watermark.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
