# Rotar tono (Hue Shift) (`hue-shift`)

## Propósito
Matriz de rotación de matiz en el espacio cromático RGB (0° a 360°).

## Arquitectura desacoplada
- `hue-shift.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `hue-shift.processor.ts` — Algoritmo puro e independiente (`applyHueShift`), sin dependencia de `CanvasImageEngine`.
- `hue-shift.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `hue-shift.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
