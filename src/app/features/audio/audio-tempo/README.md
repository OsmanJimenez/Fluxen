# Change Tempo (Keep Pitch) (`audio-tempo`)

Acelera o desacelera el tempo (`0.5×` a `2.0×`) conservando el tono original mediante ventanas Hann Overlap-Add (OLA).

## Archivos de la slice
- `audio-tempo.definition.ts`, `audio-tempo.logic.ts`, `audio-tempo.component.{ts,html,scss}`, `audio-tempo.spec.ts`.

## Limitaciones reales
- Algoritmo OLA ligero en JS puro; en factores extremos puede introducir leves artefactos de fase en percusiones.
