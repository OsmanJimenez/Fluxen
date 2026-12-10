# Efecto Viñeta (`vignette-effect`)

## Propósito
Oscurecimiento radial progresivo desde el centro hacia las esquinas con intensidad regulable.

## Arquitectura desacoplada
- `vignette-effect.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `vignette-effect.processor.ts` — Algoritmo puro e independiente (`applyVignette`), sin dependencia de `CanvasImageEngine`.
- `vignette-effect.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `vignette-effect.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
