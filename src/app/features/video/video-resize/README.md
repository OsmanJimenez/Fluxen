# Resize Video (`video-resize`)

Escala videos a dimensiones pares compatibles con H.264/VP9 mediante `mediabunny`.

## Archivos de la slice
- `video-resize.definition.ts`, `video-resize.logic.ts`, `video-resize.component.{ts,html,scss}`, `video-resize.spec.ts`.

## Limitaciones reales
- Redondea ancho y alto al múltiplo de 2 más cercano requerido por códecs de video YUV420.
