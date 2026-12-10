# Discount Calculator (`discount-calculator`)

Calcula el precio final, ahorro total y descuento efectivo con soporte para descuento adicional apilado.

## Arquitectura
- `discount-calculator.logic.ts`: Aplicación secuencial de descuentos p · (1 - d1) · (1 - d2).
- `discount-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `discount-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
