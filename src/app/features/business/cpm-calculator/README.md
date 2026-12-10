# CPM Calculator (`cpm-calculator`)

Calcula el Costo Por Mil Impresiones (CPM), costo por impresión individual y presupuesto para alcanzar impresiones objetivo.

## Qué hace esta feature
- Calcula `CPM = (inversión / impresiones) * 1000`, costo unitario por impresión y presupuesto necesario para impresiones objetivo.

## Archivos de la slice
- `cpm-calculator.definition.ts`: definición y manifiesto lazy.
- `cpm-calculator.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `cpm-calculator.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `cpm-calculator.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
