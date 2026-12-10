# Video Trim (`video-trim`)

Recorta un rango temporal `[inicio, fin]` en segundos de un video local mediante `mediabunny`.

## Archivos de la slice
- `video-trim.definition.ts`, `video-trim.logic.ts`, `video-trim.component.{ts,html,scss}`, `video-trim.spec.ts`.

## Limitaciones reales
- Requiere WebCodecs para re-codificar el fragmento recortado con precisión de cuadro.
