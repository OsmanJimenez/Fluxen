# Simulador de daltonismo en imagen (`image-color-blindness`)

## Propósito
Aplica matrices de simulación cromática (Protanopía, Deuteranopía, Tritanopía y Acromatopsia).

## Arquitectura desacoplada
- `image-color-blindness.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-color-blindness.processor.ts` — Algoritmo puro e independiente (`applyColorBlindness`), sin dependencia de `CanvasImageEngine`.
- `image-color-blindness.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `image-color-blindness.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
