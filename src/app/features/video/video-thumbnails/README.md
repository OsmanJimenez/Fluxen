# Video Thumbnails (`video-thumbnails`)

Extrae una cuadrícula de N miniaturas uniformemente espaciadas a lo largo de la duración de un video local.

## Archivos de la slice
- `video-thumbnails.definition.ts`, `video-thumbnails.logic.ts`, `video-thumbnails.component.{ts,html,scss}`, `video-thumbnails.spec.ts`.

## Limitaciones reales
- Utiliza búsqueda de fotogramas (`video.currentTime`) y renderizado Canvas en el navegador.
