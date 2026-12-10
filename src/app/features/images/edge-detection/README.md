# Detección de bordes (`edge-detection`)

## Propósito
Operador Laplaciano 3×3 [-1,-1,-1,-1,8,-1,-1,-1,-1] resaltando contornos.

## Arquitectura desacoplada
- `edge-detection.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `edge-detection.processor.ts` — Algoritmo puro e independiente (`applyEdgeDetection`), sin dependencia de `CanvasImageEngine`.
- `edge-detection.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `edge-detection.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
