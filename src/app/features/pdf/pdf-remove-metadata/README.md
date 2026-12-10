# Remove PDF Metadata (`pdf-remove-metadata`)

Elimina metadatos de privacidad del diccionario `Info` (título, autor, asunto, palabras clave, creador, productor) y borra el flujo `/Metadata` XMP del catálogo PDF.

## Qué hace esta feature
- Sanitiza los campos de autoría localmente con `@cantoo/pdf-lib` antes de compartir el documento.

## Archivos de la slice
- `pdf-remove-metadata.definition.ts`, `pdf-remove-metadata.logic.ts`, `pdf-remove-metadata.component.{ts,html,scss}`, `pdf-remove-metadata.spec.ts`.

## Limitaciones reales
- No elimina metadatos EXIF que pudieran existir dentro de imágenes JPEG incrustadas en el PDF.
