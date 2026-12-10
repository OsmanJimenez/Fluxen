# Colorear / Teñir imagen (`colorize-image`)

## Propósito
Aplica un tinte cromático proporcional a la luminancia original con intensidad ajustable.

## Arquitectura desacoplada
- `colorize-image.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `colorize-image.processor.ts` — Algoritmo puro e independiente (`applyColorize`), sin dependencia de `CanvasImageEngine`.
- `colorize-image.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `colorize-image.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
