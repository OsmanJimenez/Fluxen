# Convertir audio (`audio-convert`)

## Propósito
Convierte archivos MP3, WAV, FLAC, OGG o M4A localmente con reproductor integrado para original y resultado.

## Ficha técnica
- **ID:** `audio-convert`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-convert`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossy`
- **Formatos de entrada:** `wav`, `mp3`, `ogg`, `m4a`, `flac`
- **Formatos de salida:** `wav`, `m4a`, `ogg`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Formato de salida** (`targetFormat`, tipo `select`, valor por defecto: `wav`)

## Estructura de la feature
- `audio-convert.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-convert.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Convertir desde MP3/M4A a WAV no recupera frecuencias perdidas previamente.
- M4A/OGG requiere WebCodecs AudioEncoder; WAV funciona con Web Audio API en todos los navegadores.
