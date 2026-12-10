# Creador de Pixel Art (`pixel-art-maker`)

## Propósito
Combina pixelado por bloques y cuantización retro de paleta de colores.

## Arquitectura desacoplada
- `pixel-art-maker.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pixel-art-maker.processor.ts` — Algoritmo puro e independiente (`applyPixelArt`), sin dependencia de `CanvasImageEngine`.
- `pixel-art-maker.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `pixel-art-maker.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
