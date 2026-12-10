# Revenue Calculator (`revenue-calculator`)

Calcula ingresos mensuales actuales y proyecta el crecimiento compuesto (CMGR) a N meses con ingresos acumulados.

## Qué hace esta feature
- Proyecta crecimiento compuesto mes a mes (`MRR * (1 + g)^t`), calcula ingresos acumulados del horizonte elegido (1–60 meses) y ARR final.

## Archivos de la slice
- `revenue-calculator.definition.ts`: definición y manifiesto lazy.
- `revenue-calculator.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `revenue-calculator.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `revenue-calculator.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
