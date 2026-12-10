# Corrección Gamma (`gamma-correction`)

## Propósito
Transformación no lineal 255 × (c / 255)^(1 / γ) para aclarar u oscurecer tonos medios.

## Arquitectura desacoplada
- `gamma-correction.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `gamma-correction.processor.ts` — Algoritmo puro e independiente (`applyGamma`), sin dependencia de `CanvasImageEngine`.
- `gamma-correction.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `gamma-correction.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
