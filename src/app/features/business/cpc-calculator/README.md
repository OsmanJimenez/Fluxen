# CPC Calculator (`cpc-calculator`)

Calcula el Costo Por Clic (CPC), los clics obtenidos por cada $100 invertidos y el presupuesto necesario para un objetivo de clics.

## Qué hace esta feature
- Calcula `CPC = inversión / clics` con 4 decimales de precisión, rendimiento por cada $100 y presupuesto proyectado.

## Archivos de la slice
- `cpc-calculator.definition.ts`: definición y manifiesto lazy.
- `cpc-calculator.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `cpc-calculator.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `cpc-calculator.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
