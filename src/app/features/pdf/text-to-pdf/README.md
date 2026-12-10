# Text to PDF (`text-to-pdf`)

Convierte texto plano en un archivo PDF paginado localmente mediante `@cantoo/pdf-lib`.

## Qué hace esta feature
- Ajusta líneas automáticamente al ancho de página elegido (`A4`, `Letter`, `A3`, `A5`, `Legal`), tamaño de fuente (8–24 pt) y márgenes (24–96 pt).
- Pagina de forma automática textos extensos y descarga el PDF binario real.

## Archivos de la slice
- `text-to-pdf.definition.ts`, `text-to-pdf.logic.ts`, `text-to-pdf.component.{ts,html,scss}`, `text-to-pdf.spec.ts`.

## Limitaciones reales
- Utiliza la fuente estándar `Helvetica` (codificación WinAnsi); caracteres fuera de Latin-1 se sustituyen de forma segura para evitar fallos de codificación.
