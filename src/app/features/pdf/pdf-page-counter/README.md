# PDF Page Counter (`pdf-page-counter`)

Cuenta las páginas reales de un PDF, clasifica su orientación (vertical, horizontal o cuadrada) y agrupa sus formatos de papel (`A4`, `Letter`, `A3`, `A5`, `Legal` o personalizado).

## Qué hace esta feature
- Inspecciona tamaño y rotación efectiva de cada página con `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-page-counter.definition.ts`, `pdf-page-counter.logic.ts`, `pdf-page-counter.component.{ts,html,scss}`, `pdf-page-counter.spec.ts`.

## Limitaciones reales
- Tolerancia de ±8 puntos PDF al identificar formatos estándar de papel.
