# Waveform Viewer (`audio-waveform`)

Renderiza la envolvente de picos de cualquier audio como imagen vectorial SVG lista para visualizar y descargar.

## Archivos de la slice
- `audio-waveform.definition.ts`, `audio-waveform.logic.ts`, `audio-waveform.component.{ts,html,scss}`, `audio-waveform.spec.ts`.

## Limitaciones reales
- Analiza el primer canal (`channels[0]`) del audio decodificado.
