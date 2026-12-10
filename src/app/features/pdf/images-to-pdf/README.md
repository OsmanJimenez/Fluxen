# Imágenes a PDF (`images-to-pdf`)

Combina una o varias imágenes PNG/JPG en un documento PDF multipágina localmente mediante `@cantoo/pdf-lib`.

## Qué hace esta feature
- Permite añadir múltiples imágenes, reordenarlas (subir/bajar/eliminar) y elegir tamaño exacto de imagen o papel estándar (`A4`, `Letter`, `A3`, `A5`, `Legal`).
- Detecta la firma binaria PNG/JPG real y escala proporcionalmente centrando cada imagen dentro de los márgenes.

## Archivos de la slice
- `images-to-pdf.definition.ts`, `images-to-pdf.logic.ts`, `images-to-pdf.component.{ts,html,scss}`, `images-to-pdf.spec.ts`.

## Limitaciones reales
- Embebe directamente PNG y JPEG; otros formatos (WebP/AVIF) deben convertirse primero a PNG o JPG.
