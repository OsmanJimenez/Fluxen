# Umbral blanco y negro (`threshold-image`)

## Propósito
Binarización pura a blanco (255) o negro (0) comparando luminancia contra el umbral elegido.

## Arquitectura desacoplada
- `threshold-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `threshold-image.processor.ts` — Algoritmo puro e independiente (`applyThreshold`), sin dependencia de `CanvasImageEngine`.
- `threshold-image.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `threshold-image.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
