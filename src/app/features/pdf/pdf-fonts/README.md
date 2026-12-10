# PDF Font Inspector (`pdf-fonts`)

Lista las fuentes tipográficas (`/BaseFont`) referenciadas en un PDF e identifica cuáles están embebidas como subconjunto (`ABCDEF+Nombre`).

## Qué hace esta feature
- Escanea los diccionarios de fuentes del binario PDF de forma instantánea y local.

## Archivos de la slice
- `pdf-fonts.definition.ts`, `pdf-fonts.logic.ts`, `pdf-fonts.component.{ts,html,scss}`, `pdf-fonts.spec.ts`.

## Limitaciones reales
- En PDFs con flujos de objetos (`ObjStm`) comprimidos con Flate, las declaraciones `/BaseFont` dentro de objetos comprimidos pueden no aparecer en un escaneo plano sin descompresión.
