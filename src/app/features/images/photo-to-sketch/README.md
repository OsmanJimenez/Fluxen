# Foto a Boceto (Lápiz) (`photo-to-sketch`)

## Propósito
Detección de bordes invertida en escala de grises simulando trazo a lápiz sobre papel blanco.

## Arquitectura desacoplada
- `photo-to-sketch.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `photo-to-sketch.processor.ts` — Algoritmo puro e independiente (`applyPhotoToSketch`), sin dependencia de `CanvasImageEngine`.
- `photo-to-sketch.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `photo-to-sketch.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
