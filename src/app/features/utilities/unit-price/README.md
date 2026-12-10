# Unit Price Comparison (`unit-price`)

Compara dos presentaciones de un producto para determinar cuál ofrece menor precio por gramo, mililitro o unidad.

## Arquitectura
- `unit-price.logic.ts`: Normalización a precio por unidad base y porcentaje de ahorro entre opción A y B.
- `unit-price.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `unit-price.spec.ts`: pruebas unitarias verificando resultados y casos límite.
