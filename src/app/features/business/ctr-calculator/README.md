# CTR Calculator (`ctr-calculator`)

Calcula la tasa de clics (CTR%) a partir de clics e impresiones y estima los clics esperados para un CTR objetivo.

## Qué hace esta feature
- Calcula `CTR = (clics / impresiones) * 100`, relación de impresiones por clic y clics requeridos para alcanzar un CTR meta.

## Archivos de la slice
- `ctr-calculator.definition.ts`: definición y manifiesto lazy.
- `ctr-calculator.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `ctr-calculator.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `ctr-calculator.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
