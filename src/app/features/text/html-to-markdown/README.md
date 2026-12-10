# HTML to Markdown (`html-to-markdown`)

Convierte HTML sanitizado (encabezados `h1–h3`, negritas, cursivas, código, enlaces y listas) a sintaxis Markdown limpia.

## Archivos de la slice
- `html-to-markdown.definition.ts`, `html-to-markdown.logic.ts`, `html-to-markdown.component.{ts,html,scss}`, `html-to-markdown.spec.ts`.

## Limitaciones reales
- Elimina `<script>` y etiquetas desconocidas; tablas HTML complejas no se convierten automáticamente.
