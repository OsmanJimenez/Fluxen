# Solarizar imagen (`solarize-image`)

## Propósito
Invierte únicamente los canales RGB que superan el umbral de solarización configurado.

## Arquitectura desacoplada
- `solarize-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `solarize-image.processor.ts` — Algoritmo puro e independiente (`applySolarize`), sin dependencia de `CanvasImageEngine`.
- `solarize-image.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `solarize-image.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
