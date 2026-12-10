# Generador Duotono (`duotone-generator`)

## Propósito
Mapeo lineal de la luminancia de cada píxel entre dos colores configurables (sombras y luces).

## Arquitectura desacoplada
- `duotone-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `duotone-generator.processor.ts` — Algoritmo puro e independiente (`applyDuotone`), sin dependencia de `CanvasImageEngine`.
- `duotone-generator.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `duotone-generator.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
