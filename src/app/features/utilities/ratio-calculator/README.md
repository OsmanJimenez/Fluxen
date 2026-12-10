# Ratio Calculator (`ratio-calculator`)

Simplifica razones a : b a su mínima expresión entera y calcula porcentajes relativos.

## Arquitectura
- `ratio-calculator.logic.ts`: Reducción mediante máximo común divisor y distribución porcentual.
- `ratio-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `ratio-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
