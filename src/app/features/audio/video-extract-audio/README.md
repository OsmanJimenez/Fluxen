# Extraer audio de video (`video-extract-audio`)

Separa la pista de audio de un video local (MP4, WebM, MOV) descartando la pista de video mediante `mediabunny`.

## Archivos de la slice
- `video-extract-audio.definition.ts`, `video-extract-audio.logic.ts`, `video-extract-audio.component.{ts,html,scss}`, `video-extract-audio.spec.ts`.

## Limitaciones reales
- Requiere soporte WebCodecs del navegador y un archivo de video que contenga pista de audio.
