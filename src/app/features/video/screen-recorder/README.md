# Screen Recorder (`screen-recorder`)

## Propósito
Screen Recorder Record your screen, a window or a tab, with mic and system audio

## Ficha técnica
- **ID:** `screen-recorder`
- **Dominio:** `video`
- **Ruta:** `/#/tool/screen-recorder`
- **Arquetipo:** `recorder`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `screen-recorder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `screen-recorder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
