# Posterizar imagen (`posterize-image`)

## Propósito
Cuantización uniforme de cada canal RGB a un número discreto de niveles (2 a 16).

## Arquitectura desacoplada
- `posterize-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `posterize-image.processor.ts` — Algoritmo puro e independiente (`applyPosterize`), sin dependencia de `CanvasImageEngine`.
- `posterize-image.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `posterize-image.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
