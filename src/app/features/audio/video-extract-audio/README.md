# Extraer audio de video (`video-extract-audio`)

## Propósito
Extrae audio a WAV, M4A u OGG localmente y continúa convirtiéndolo sin descargar.

## Ficha técnica
- **ID:** `video-extract-audio`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/video-extract-audio`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `mp4`, `webm`, `mov`, `mkv`
- **Formatos de salida:** `wav`, `m4a`, `ogg`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Formato de audio** (`targetFormat`, tipo `select`, valor por defecto: `wav`)

## Estructura de la feature
- `video-extract-audio.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `video-extract-audio.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- El video debe contener una pista de audio decodificable por el navegador.
