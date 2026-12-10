# GIF Maker (`gif-maker`)

## Propósito
Image GIF Maker Animated GIFs from a sequence of images

## Ficha técnica
- **ID:** `gif-maker`
- **Dominio:** `images`
- **Ruta:** `/#/tool/gif-maker`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `gif-maker.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `gif-maker.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- La codificación de GIF animado multipágina requiere un codificador GIF dedicado no instalado en este bundle.
