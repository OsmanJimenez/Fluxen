# Compress PDF (`pdf-compress`)

Optimiza la estructura interna de un PDF mediante flujos de objetos comprimidos (`useObjectStreams: true`) y eliminación opcional de metadatos XMP, reportando el ahorro real en bytes.

## Qué hace esta feature
- Reempaqueta la tabla de objetos con compresión Flate y muestra la comparación exacta antes/después sin anunciar reducciones ficticias.

## Archivos de la slice
- `pdf-compress.definition.ts`, `pdf-compress.logic.ts`, `pdf-compress.component.{ts,html,scss}`, `pdf-compress.spec.ts`.

## Limitaciones reales
- No re-muestrea ni recomprime con pérdida las imágenes JPEG/PNG incrustadas dentro del PDF; en PDFs dominados por fotos ya comprimidas, la reducción estructural puede ser mínima.
