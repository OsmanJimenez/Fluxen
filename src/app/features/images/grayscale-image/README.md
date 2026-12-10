# Escala de grises (`grayscale-image`)

## Propósito
Conversión de canales RGB a luminancia usando Rec. 709 (0.2126R + 0.7152G + 0.0722B) con mezcla ajustable.

## Arquitectura desacoplada
- `grayscale-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `grayscale-image.processor.ts` — Algoritmo puro e independiente (`applyGrayscale`), sin dependencia de `CanvasImageEngine`.
- `grayscale-image.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `grayscale-image.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
