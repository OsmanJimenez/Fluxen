# Webcam Photo (`webcam-photo`)

Captura fotografías directamente desde tu cámara web mediante `navigator.mediaDevices.getUserMedia` con temporizador (`0s`, `3s`, `5s`), modo espejo y galería local descargable en PNG.

## Funcionalidad real

- **Acceso local a cámara:** solicita permiso únicamente al pulsar «Activar cámara» y libera todas las pistas (`track.stop()`) al detener o salir del componente.
- **Temporizador y espejo:** cuenta regresiva visual en pantalla y volteo horizontal sincronizado en la captura Canvas.
- **Galería en sesión:** guarda múltiples capturas para revisar y descargar en PNG sin salir de la pantalla.

## Estructura del Vertical Slice

- `webcam-photo.definition.ts` — Registro y carga diferida.
- `webcam-photo.logic.ts` — `isCameraApiSupported`, `formatShotFileName` y `captureVideoFrameToPng`.
- `webcam-photo.component.ts` / `.html` / `.scss` — Estudio de captura con limpieza automática de `MediaStream`.
- `webcam-photo.spec.ts` — Pruebas de generación de nombres con marca de tiempo.

## Limitaciones reales

- Requiere contexto seguro (`HTTPS` o `localhost`) y permiso explícito del usuario para acceder a la cámara.
