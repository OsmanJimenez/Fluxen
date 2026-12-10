# Change Audio Volume (`audio-volume`)

Ajusta la ganancia lineal de un audio entre `-24 dB` y `+24 dB` y muestra el nivel pico resultante en dBFS.

## Archivos de la slice
- `audio-volume.definition.ts`, `audio-volume.logic.ts`, `audio-volume.component.{ts,html,scss}`, `audio-volume.spec.ts`.

## Limitaciones reales
- Aplica recorte estricto en `[-1, 1]` si la ganancia supera `0 dBFS`.
