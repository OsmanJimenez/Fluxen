# Extract Odd or Even Pages (`pdf-extract-odd-even`)

Separa únicamente las páginas impares (1, 3, 5...) o pares (2, 4, 6...) de un PDF, ideal para escaneos a doble cara.

## Qué hace esta feature
- Filtra índices reales por paridad (1-based) y genera un PDF limpio con `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-extract-odd-even.definition.ts`, `pdf-extract-odd-even.logic.ts`, `pdf-extract-odd-even.component.{ts,html,scss}`, `pdf-extract-odd-even.spec.ts`.

## Limitaciones reales
- Si el documento solo tiene 1 página, la extracción de páginas pares informa explícitamente que no existen páginas pares.
