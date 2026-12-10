# Rotar páginas PDF (`pdf-rotate`)

Rota páginas individuales o todo un documento PDF en incrementos de 90°, 180° o 270° acumulando sobre la rotación previa.

## Qué hace esta feature
- Modifica el diccionario `/Rotate` de cada página seleccionada sin recompresión de imágenes ni pérdida de calidad.

## Archivos de la slice
- `pdf-rotate.definition.ts`, `pdf-rotate.logic.ts`, `pdf-rotate.component.{ts,html,scss}`, `pdf-rotate.spec.ts`.

## Limitaciones reales
- Solo soporta múltiplos de 90° conforme a la especificación PDF.
