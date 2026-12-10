# Extractor de firmas (PNG transparente) (`signature-extractor`)

## Propósito
Separa trazos oscuros de tinta del papel claro convirtiendo el fondo en alfa = 0 para firmar documentos.

## Arquitectura desacoplada
- `signature-extractor.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `signature-extractor.processor.ts` — Algoritmo puro e independiente (`extractSignatureInk`), sin dependencia de `CanvasImageEngine`.
- `signature-extractor.component.ts` — Interfaz standalone con vista previa comparativa en vivo (`ImageFilterStudioComponent`).
- `signature-extractor.spec.ts` — Pruebas semánticas sobre píxeles RGBA deterministas.
- `README.md` — Documentación de la feature.

## Privacidad
Procesamiento 100 % local en tu navegador; ninguna imagen sale del dispositivo.
