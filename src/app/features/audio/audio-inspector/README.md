# Audio Inspector (`audio-inspector`)

Inspecciona propiedades reales de un archivo de audio: duración, frecuencia de muestreo, canales, nivel pico (dBFS) y nivel RMS.

## Archivos de la slice
- `audio-inspector.definition.ts`, `audio-inspector.logic.ts`, `audio-inspector.component.{ts,html,scss}`, `audio-inspector.spec.ts`.

## Limitaciones reales
- Depende de los códecs de audio soportados por `AudioContext.decodeAudioData` del navegador.
