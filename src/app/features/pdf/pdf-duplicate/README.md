# Duplicate Pages (`pdf-duplicate`)

Duplica páginas seleccionadas dentro de un PDF insertando entre 1 y 20 copias adicionales inmediatamente después de cada página elegida.

## Qué hace esta feature
- Copia los objetos de página reales mediante `@cantoo/pdf-lib` preservando el orden y contenido del documento.

## Archivos de la slice
- `pdf-duplicate.definition.ts`, `pdf-duplicate.logic.ts`, `pdf-duplicate.component.{ts,html,scss}`, `pdf-duplicate.spec.ts`.

## Limitaciones reales
- Límite de 20 copias adicionales por operación para prevenir uso excesivo de memoria en el navegador.
