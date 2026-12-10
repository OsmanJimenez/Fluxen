# Change Audio Speed (`audio-speed`)

## Propósito
Audio · Video Change Audio Speed Speed up or slow down audio (pitch follows, like a tape)

## Ficha técnica
- **ID:** `audio-speed`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-speed`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Velocidad (x)** (`rate`, tipo `range`, valor por defecto: `1.25`, unidad: x)

## Estructura de la feature
- `audio-speed.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-speed.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
