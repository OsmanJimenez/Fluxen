# Freelance Rate Calculator (`freelance-rate-calculator`)

Calcula la tarifa por hora y diaria mínima para alcanzar un ingreso neto objetivo considerando gastos, impuestos y días facturables.

## Arquitectura
- `freelance-rate-calculator.logic.ts`: Cálculo de ingresos brutos necesarios considerando tasa fiscal, gastos fijos y porcentaje de utilización facturable.
- `freelance-rate-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `freelance-rate-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
