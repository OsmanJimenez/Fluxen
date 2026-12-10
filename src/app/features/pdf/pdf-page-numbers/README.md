# Add Page Numbers (`pdf-page-numbers`)

Añade numeración de páginas configurable (`1`, `1 / N`, `Página 1 de N`) en la parte inferior central, inferior derecha o superior derecha.

## Qué hace esta feature
- Estampa números vectoriales en cada página usando `@cantoo/pdf-lib` con número inicial configurable.

## Archivos de la slice
- `pdf-page-numbers.definition.ts`, `pdf-page-numbers.logic.ts`, `pdf-page-numbers.component.{ts,html,scss}`, `pdf-page-numbers.spec.ts`.

## Limitaciones reales
- Usa fuente estándar Helvetica.
