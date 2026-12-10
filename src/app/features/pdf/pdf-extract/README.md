# Extract Pages (`pdf-extract`)

Extrae páginas o rangos específicos (`1, 3-5, 8`) de un PDF en un nuevo documento local.

## Qué hace esta feature
- Valida los rangos respecto al total real de páginas y copia únicamente las páginas seleccionadas con `@cantoo/pdf-lib`.

## Archivos de la slice
- `pdf-extract.definition.ts`, `pdf-extract.logic.ts`, `pdf-extract.component.{ts,html,scss}`, `pdf-extract.spec.ts`.

## Limitaciones reales
- Rechaza rangos fuera de límites o PDFs cifrados con contraseña.
