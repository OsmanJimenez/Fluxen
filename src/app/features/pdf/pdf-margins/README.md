# Add Margins to PDF (`pdf-margins`)

Añade espacio en blanco alrededor de cada página (ideal para encuadernación o anotaciones manuales) sin escalar ni deformar el contenido original.

## Qué hace esta feature
- Expande las dimensiones de cada página sumando los puntos configurados en los cuatro bordes y dibuja la página original desplazada en `(left, bottom)`.

## Archivos de la slice
- `pdf-margins.definition.ts`, `pdf-margins.logic.ts`, `pdf-margins.component.{ts,html,scss}`, `pdf-margins.spec.ts`.

## Limitaciones reales
- 72 puntos equivalen a 1 pulgada (25.4 mm).
