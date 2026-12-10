# Proportion Calculator (`proportion-calculator`)

Resuelve reglas de tres directas a : b = c : x y simplifica la razón resultante.

## Arquitectura
- `proportion-calculator.logic.ts`: Regla de tres x = (b × c) / a con simplificación de razón entera.
- `proportion-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `proportion-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
