# EMI Calculator (`emi-calculator`)

Calcula la cuota mensual fija (EMI), interés total y pago acumulado de un préstamo amortizable.

## Arquitectura
- `emi-calculator.logic.ts`: Fórmula francesa de amortización EMI = P · r · (1+r)^n / ((1+r)^n - 1).
- `emi-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `emi-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
