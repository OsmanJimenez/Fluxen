# Unir y organizar PDF (`pdf-merge`)

Combina dos o más documentos PDF en el orden exacto elegido por el usuario mediante `@cantoo/pdf-lib`.

## Qué hace esta feature
- Permite cargar múltiples PDFs, reordenarlos (subir/bajar/quitar) y fusionar todas sus páginas en un único PDF descargable.

## Archivos de la slice
- `pdf-merge.definition.ts`, `pdf-merge.logic.ts`, `pdf-merge.component.{ts,html,scss}`, `pdf-merge.spec.ts`.

## Limitaciones reales
- Los PDFs protegidos con contraseña de apertura deben desbloquearse previamente antes de combinarse.
