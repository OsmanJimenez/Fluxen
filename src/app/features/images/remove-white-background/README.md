# Eliminar fondo blanco (`remove-white-background`)

## Propósito
Calcula distancia euclidiana RGB al blanco puro (#FFFFFF) y asigna alfa = 0 dentro de la tolerancia.

## Arquitectura desacoplada
- `remove-white-background.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `remove-white-background.processor.ts` — Algoritmo puro e independiente (`removeWhiteBackground`), sin dependencia de `CanvasImageEngine`.
- `remove-white-background.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `remove-white-background.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
