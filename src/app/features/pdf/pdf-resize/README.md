# Resize PDF Pages (`pdf-resize`)

Escala proporcionalmente y centra todas las páginas de un PDF sobre un formato de papel estándar (`A4`, `Letter`, `A3`, `A5`, `Legal`).

## Qué hace esta feature
- Embebe cada página original mediante `doc.embedPage` dentro del nuevo lienzo preservando la relación de aspecto y contenido vectorial.

## Archivos de la slice
- `pdf-resize.definition.ts`, `pdf-resize.logic.ts`, `pdf-resize.component.{ts,html,scss}`, `pdf-resize.spec.ts`.

## Limitaciones reales
- Al embeber páginas en un nuevo documento, las anotaciones interactivas o formularios AcroForm no se transfieren como campos editables.
