# Markdown to HTML (`markdown-to-html`)

Convierte Markdown a HTML escapado y seguro para encabezados, énfasis, código en línea, listas y enlaces HTTP/HTTPS.

## Archivos de la slice
- `markdown-to-html.definition.ts`, `markdown-to-html.logic.ts`, `markdown-to-html.component.{ts,html,scss}`, `markdown-to-html.spec.ts`.

## Limitaciones reales
- Escapa HTML crudo de entrada para evitar inyección XSS.
