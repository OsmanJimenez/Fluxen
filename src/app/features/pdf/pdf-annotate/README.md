# PDF Annotator (`pdf-annotate`)

Agrega notas de comentario con recuadro y resaltados translúcidos sobre cualquier página de un PDF mediante `@cantoo/pdf-lib`.

## Qué hace esta feature
- Permite gestionar una lista de notas y resaltados por página y coordenadas `(x, y)` y estamparlos en el PDF resultante.

## Archivos de la slice
- `pdf-annotate.definition.ts`, `pdf-annotate.logic.ts`, `pdf-annotate.component.{ts,html,scss}`, `pdf-annotate.spec.ts`.

## Limitaciones reales
- Las anotaciones se dibujan directamente sobre el flujo de contenido de la página para garantizar visibilidad universal en todos los visores PDF.
