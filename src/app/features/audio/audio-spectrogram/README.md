# Audio Spectrogram (`audio-spectrogram`)

Calcula la Transformada Discreta de Fourier (DFT con ventana Hann) del audio para visualizar su espectro de frecuencias y estimar el tono dominante en Hz.

## Archivos de la slice
- `audio-spectrogram.definition.ts`, `audio-spectrogram.logic.ts`, `audio-spectrogram.component.{ts,html,scss}`, `audio-spectrogram.spec.ts`.

## Limitaciones reales
- Analiza una ventana representativa de 512 muestras con resolución espectral `sampleRate / 512 Hz`.
