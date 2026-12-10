# Circle Crop (`circle-crop`)

## Propósito
Crop to a circle, for avatars and profile photos

## Ficha técnica
- **ID:** `circle-crop`
- **Dominio:** `images`
- **Ruta:** `/#/tool/circle-crop`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `png`, `jpg`, `webp`
- **Formatos de salida:** `png`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `circle-crop.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `circle-crop.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
