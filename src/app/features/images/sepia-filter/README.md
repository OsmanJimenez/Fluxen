# Filtro Sepia (`sepia-filter`)

## Propósito
Matriz cromática sepia clásica con intensidad regulable de 0 % a 100 %.

## Arquitectura desacoplada
- `sepia-filter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `sepia-filter.processor.ts` — Algoritmo puro e independiente (`applySepia`), sin dependencia de `CanvasImageEngine`.
- `sepia-filter.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `sepia-filter.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
