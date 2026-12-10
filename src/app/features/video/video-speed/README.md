# Change Video Speed (`video-speed`)

Ajusta la velocidad de reproducción de un video entre `0.25×` y `4×` con preservación de tono y cálculo de duración ajustada.

## Archivos de la slice
- `video-speed.definition.ts`, `video-speed.logic.ts`, `video-speed.component.{ts,html,scss}`, `video-speed.spec.ts`.

## Limitaciones reales
- Aplica el cambio de velocidad en tiempo real mediante `HTMLVideoElement.playbackRate` sin re-codificación destructiva.
