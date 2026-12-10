# Audio Joiner (`audio-joiner`)

Concatena 2 o más archivos de audio con una pausa de silencio configurable entre pistas y exporta el resultado en WAV.

## Archivos de la slice
- `audio-joiner.definition.ts`, `audio-joiner.logic.ts`, `audio-joiner.component.{ts,html,scss}`, `audio-joiner.spec.ts`.

## Limitaciones reales
- Utiliza la frecuencia de muestreo del primer clip como referencia de salida.
