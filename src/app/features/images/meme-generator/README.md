# Meme Generator (`meme-generator`)

## Propósito
Image Meme Generator Classic top and bottom text on any image

## Ficha técnica
- **ID:** `meme-generator`
- **Dominio:** `images`
- **Ruta:** `/#/tool/meme-generator`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Texto superior del meme** (`text`, tipo `text`, valor por defecto: `CUANDO PROCESAS 100% LOCAL`)

## Estructura de la feature
- `meme-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `meme-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
