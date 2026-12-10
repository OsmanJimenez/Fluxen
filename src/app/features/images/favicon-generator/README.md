# Favicon Generator (`favicon-generator`)

## Propósito
Image · SVG Favicon Generator favicon.ico, PNG favicons, Apple touch and PWA icons from a logo or letter

## Ficha técnica
- **ID:** `favicon-generator`
- **Dominio:** `images`
- **Ruta:** `/#/tool/favicon-generator`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `favicon-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `favicon-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
