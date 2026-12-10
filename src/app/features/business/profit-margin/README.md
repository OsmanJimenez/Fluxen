# Profit Margin Calculator (`profit-margin`)

Calcula margen bruto %, recargo (markup %) y utilidad neta a partir del costo y el precio de venta.

## Qué hace esta feature
- Calcula margen bruto (`(precio - costo) / precio`), markup (`(precio - costo) / costo`), utilidad unitaria y utilidad acumulada por volumen.

## Archivos de la slice
- `profit-margin.definition.ts`: definición y manifiesto lazy.
- `profit-margin.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `profit-margin.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `profit-margin.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
