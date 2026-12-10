# ROAS Calculator (`roas-calculator`)

Mide el Retorno de la Inversión Publicitaria (ROAS), ROI neto publicitario y el ROAS mínimo de equilibrio según tu margen bruto.

## Qué hace esta feature
- Calcula `ROAS = ingresos / gasto`, `ROAS de equilibrio = 100 / margenBruto%` y la utilidad neta real tras descontar costo de mercancía y pauta.

## Archivos de la slice
- `roas-calculator.definition.ts`: definición y manifiesto lazy.
- `roas-calculator.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `roas-calculator.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `roas-calculator.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
