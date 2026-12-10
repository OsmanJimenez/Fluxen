# HTML Encoder (`html-entities`)

Escapa caracteres especiales a entidades HTML seguras (&lt;, &gt;, &amp;, &quot;, &#39;).

## Arquitectura
- `html-entities.logic.ts`: función pura `encodeHtml` 100% local.
- `html-entities.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `html-entities.spec.ts`: prueba semántica determinista.
