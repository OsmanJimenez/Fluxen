# Pixelar imagen (`image-pixelate`)

## Propósito
Agrupación y promedio de color por bloques de N×N píxeles.

## Arquitectura desacoplada
- `image-pixelate.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-pixelate.processor.ts` — Algoritmo puro e independiente (`applyPixelate`), sin dependencia de `CanvasImageEngine`.
- `image-pixelate.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `image-pixelate.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
