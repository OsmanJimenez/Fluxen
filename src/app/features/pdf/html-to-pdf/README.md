# HTML to PDF (`html-to-pdf`)

Sanitiza fragmentos HTML y genera un documento listo para guardar como PDF mediante el motor de impresión del navegador.

## Qué hace esta feature
- Elimina etiquetas `<script>`, `<iframe>`, protocolos `javascript:` y atributos `on*` antes de previsualizar o imprimir.
- Ofrece vista previa en vivo, impresión directa a PDF (`window.print`) y descarga del HTML limpio.

## Archivos de la slice
- `html-to-pdf.definition.ts`, `html-to-pdf.logic.ts`, `html-to-pdf.component.{ts,html,scss}`, `html-to-pdf.spec.ts`.

## Limitaciones reales
- La generación del archivo PDF final se apoya en el diálogo "Guardar como PDF" del navegador para preservar CSS moderno sin backend.
