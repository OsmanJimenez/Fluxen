# Eliminar pantalla verde (Chroma Key) (`green-screen-remover`)

## Propósito
Detecta dominancia del canal verde sobre rojo y azul (G − max(R, B) ≥ tolerancia) y aplica transparencia.

## Arquitectura desacoplada
- `green-screen-remover.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `green-screen-remover.processor.ts` — Algoritmo puro e independiente (`removeGreenScreen`), sin dependencia de `CanvasImageEngine`.
- `green-screen-remover.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `green-screen-remover.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
