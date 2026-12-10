# Grano fotográfico (Film Grain) (`film-grain`)

## Propósito
Ruido determinista de luminancia simulando película fotográfica de 35 mm.

## Arquitectura desacoplada
- `film-grain.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `film-grain.processor.ts` — Algoritmo puro e independiente (`applyFilmGrain`), sin dependencia de `CanvasImageEngine`.
- `film-grain.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `film-grain.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
