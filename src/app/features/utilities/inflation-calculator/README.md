# Inflation Calculator (`inflation-calculator`)

Calcula el costo futuro equivalente y la pérdida de poder adquisitivo de un monto tras N años de inflación.

## Arquitectura
- `inflation-calculator.logic.ts`: Fórmula de costo futuro A·(1+i)^n y poder adquisitivo real A/(1+i)^n.
- `inflation-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `inflation-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
