# Exponent & Root Calculator (`exponent-calculator`)

Calcula potencias x^n y raíces enésimas n√x incluyendo exponentes negativos y fraccionarios.

## Arquitectura
- `exponent-calculator.logic.ts`: Cálculo exacto de Math.pow(base, exp) y raíz enésima real con soporte de bases negativas en índices impares.
- `exponent-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `exponent-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
