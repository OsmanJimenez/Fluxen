# Censurar imagen (Irreversible) (`image-redact`)

## Propósito
Destruye irreversiblemente el detalle mediante pixelado de bloque grueso sobre los píxeles exportados.

## Arquitectura desacoplada
- `image-redact.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `image-redact.processor.ts` — Algoritmo puro e independiente (`applyImageRedaction`), sin dependencia de `CanvasImageEngine`.
- `image-redact.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `image-redact.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
