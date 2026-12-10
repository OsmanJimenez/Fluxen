# Dividir PDF (`pdf-split`)

Divide un PDF en bloques fijos de N páginas y empaqueta los PDFs resultantes en un archivo `.zip` local.

## Qué hace esta feature
- Permite configurar cuántas páginas incluye cada fragmento (desde 1 página por archivo hasta bloques de N páginas).
- Genera cada parte mediante `@cantoo/pdf-lib` y las empaqueta con `@zip.js/zip.js`.

## Archivos de la slice
- `pdf-split.definition.ts`, `pdf-split.logic.ts`, `pdf-split.component.{ts,html,scss}`, `pdf-split.spec.ts`.

## Limitaciones reales
- No procesa PDFs cifrados con contraseña de apertura.
