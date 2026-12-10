# Eliminar fondo sólido (`remove-background`)

## Propósito
Muestrea el color de fondo de la esquina superior izquierda y elimina píxeles dentro de la tolerancia.

## Arquitectura desacoplada
- `remove-background.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `remove-background.processor.ts` — Algoritmo puro e independiente (`removeSolidBackground`), sin dependencia de `CanvasImageEngine`.
- `remove-background.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `remove-background.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
