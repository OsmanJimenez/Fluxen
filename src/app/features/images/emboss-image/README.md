# Efecto Relieve (Emboss) (`emboss-image`)

## Propósito
Convolución direccional 3×3 [-2,-1,0,-1,1,1,0,1,2] con sesgo medio 128.

## Arquitectura desacoplada
- `emboss-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `emboss-image.processor.ts` — Algoritmo puro e independiente (`applyEmboss`), sin dependencia de `CanvasImageEngine`.
- `emboss-image.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `emboss-image.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
