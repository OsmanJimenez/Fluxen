# Audio Trimmer (`audio-trimmer`)

Recorta un segmento exacto entre `inicio` y `fin` (en segundos) de un archivo de audio y lo exporta como WAV reproducible.

## Archivos de la slice
- `audio-trimmer.definition.ts`, `audio-trimmer.logic.ts`, `audio-trimmer.component.{ts,html,scss}`, `audio-trimmer.spec.ts`.

## Limitaciones reales
- El recorte se realiza sobre muestras PCM decodificadas y se exporta en WAV.
