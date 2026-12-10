# Crop Video (`video-crop`)

## Propósito
Video Crop Video Crop to 1:1, 9:16, 4:5 or 16:9

## Ficha técnica
- **ID:** `video-crop`
- **Dominio:** `video`
- **Ruta:** `/#/tool/video-crop`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `video-crop.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-crop.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
