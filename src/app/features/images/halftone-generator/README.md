# Efecto Semitono (Halftone) (`halftone-generator`)

## Propósito
Tramado ordenado mediante matriz de Bayer 4×4 produciendo semitonos de alto contraste.

## Arquitectura desacoplada
- `halftone-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `halftone-generator.processor.ts` — Algoritmo puro e independiente (`applyHalftone`), sin dependencia de `CanvasImageEngine`.
- `halftone-generator.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `halftone-generator.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
