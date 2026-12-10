# Change Audio Speed (`audio-speed`)

Cambia la velocidad de reproducción (`0.5×` a `2.0×`) mediante remuestreo lineal (el tono acompaña a la velocidad).

## Archivos de la slice
- `audio-speed.definition.ts`, `audio-speed.logic.ts`, `audio-speed.component.{ts,html,scss}`, `audio-speed.spec.ts`.

## Limitaciones reales
- Para mantener el tono original al cambiar velocidad, usa `audio-tempo`.
