# PDF Metadata (`pdf-inspector`)

Inspector y editor local de metadatos del diccionario `Info` de un PDF (título, autor, asunto, palabras clave, creador y productor).

## Qué hace esta feature
- Lee los campos existentes con `@cantoo/pdf-lib`, permite editarlos y guarda un nuevo PDF actualizado.

## Archivos de la slice
- `pdf-inspector.definition.ts`, `pdf-inspector.logic.ts`, `pdf-inspector.component.{ts,html,scss}`, `pdf-inspector.spec.ts`.

## Limitaciones reales
- Edita el diccionario estándar PDF `Info`; no edita flujos XML XMP personalizados.
