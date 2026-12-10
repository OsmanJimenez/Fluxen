# Webcam Photo (`webcam-photo`)

## Propósito
Webcam Photo Take photos with your camera, with a countdown

## Ficha técnica
- **ID:** `webcam-photo`
- **Dominio:** `images`
- **Ruta:** `/#/tool/webcam-photo`
- **Arquetipo:** `recorder`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `webcam-photo.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `webcam-photo.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
