# Audio Fade In / Out (`audio-fade`)

## Propósito
Audio Audio Fade In / Out Add smooth fades to a clip

## Ficha técnica
- **ID:** `audio-fade`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-fade`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Duración de fade (s)** (`fadeSeconds`, tipo `range`, valor por defecto: `2`, unidad: s)

## Estructura de la feature
- `audio-fade.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-fade.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
