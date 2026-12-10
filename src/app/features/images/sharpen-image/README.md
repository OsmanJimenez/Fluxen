# Enfocar / Nitidez (`sharpen-image`)

## Propósito
Convolución 3×3 de realce de bordes con intensidad regulable.

## Arquitectura desacoplada
- `sharpen-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `sharpen-image.processor.ts` — Algoritmo puro e independiente (`applySharpen`), sin dependencia de `CanvasImageEngine`.
- `sharpen-image.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `sharpen-image.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
