# Webcam Recorder (`webcam-recorder`)

## Propósito
Webcam Recorder Record video from your camera and microphone

## Ficha técnica
- **ID:** `webcam-recorder`
- **Dominio:** `video`
- **Ruta:** `/#/tool/webcam-recorder`
- **Arquetipo:** `recorder`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `webcam-recorder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `webcam-recorder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
