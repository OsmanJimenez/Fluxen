# PDF Editor (`pdf-editor`)

Editor local de propiedades documentales e inserción de texto superpuesto sobre cualquier página de un PDF.

## Qué hace esta feature
- Carga título y autor existentes, permite actualizarlos e insertar bloques de texto en la página y coordenadas indicadas con `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-editor.definition.ts`, `pdf-editor.logic.ts`, `pdf-editor.component.{ts,html,scss}`, `pdf-editor.spec.ts`.

## Limitaciones reales
- Inserta nuevo contenido textual encima del PDF existente; no re-maqueta párrafos ya rasterizados o compuestos dentro del flujo original del PDF.
