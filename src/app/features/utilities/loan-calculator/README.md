# Loan Calculator (`loan-calculator`)

Calcula cuota mensual, interés total y tabla de amortización anual de un préstamo personal o comercial.

## Arquitectura
- `loan-calculator.logic.ts`: Amortización francesa con resumen por año de capital amortizado, intereses y saldo pendiente.
- `loan-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `loan-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
