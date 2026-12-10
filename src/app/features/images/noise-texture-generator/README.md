# Noise Texture Generator (`noise-texture-generator`)

## Propósito
Noise Texture Generator Grainy textures as PNG

## Ficha técnica
- **ID:** `noise-texture-generator`
- **Dominio:** `images`
- **Ruta:** `/#/tool/noise-texture-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `noise-texture-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `noise-texture-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
