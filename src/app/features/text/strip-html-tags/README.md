# Strip HTML Tags (`strip-html-tags`)

Extrae texto plano limpio desde marcado HTML eliminando etiquetas, `<script>`, `<style>` y decodificando entidades comunes.

## Archivos de la slice
- `strip-html-tags.definition.ts`, `strip-html-tags.logic.ts`, `strip-html-tags.component.{ts,html,scss}`, `strip-html-tags.spec.ts`.

## Limitaciones reales
- Decodifica entidades HTML principales (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&nbsp;`).
