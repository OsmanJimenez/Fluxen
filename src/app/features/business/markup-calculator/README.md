# Markup Calculator (`markup-calculator`)

Calcula el precio de venta, la ganancia bruta y el margen bruto equivalente a partir del costo y el porcentaje de recargo (markup).

## Qué hace esta feature
- Distingue explícitamente entre recargo sobre costo (`markup`) y margen bruto sobre precio de venta (`profit / price`).

## Archivos de la slice
- `markup-calculator.definition.ts`: definición y manifiesto lazy.
- `markup-calculator.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `markup-calculator.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `markup-calculator.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
