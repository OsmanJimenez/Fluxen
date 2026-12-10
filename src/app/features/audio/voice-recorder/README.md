# Voice Recorder (`voice-recorder`)

Grabador de voz local mediante `MediaDevices.getUserMedia` y `MediaRecorder`, con temporizador en vivo, reproducción inmediata y descarga sin servidores.

## Archivos de la slice
- `voice-recorder.definition.ts`, `voice-recorder.logic.ts`, `voice-recorder.component.{ts,html,scss}`, `voice-recorder.spec.ts`.

## Limitaciones reales
- Requiere permiso de micrófono del usuario en contexto seguro (`https://` o `localhost`).
