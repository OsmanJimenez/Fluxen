# Pitch Shifter (`audio-pitch`)

Desplaza el tono de un audio entre `-12` y `+12` semitonos combinando estiramiento temporal OLA y remuestreo compensado para conservar la duración.

## Archivos de la slice
- `audio-pitch.definition.ts`, `audio-pitch.logic.ts`, `audio-pitch.component.{ts,html,scss}`, `audio-pitch.spec.ts`.

## Limitaciones reales
- Utiliza DSP OLA en navegador sin librerías nativas de phase vocoder.
