# Compound Interest (`compound-interest`)

Calcula el monto futuro con interés compuesto, aportes mensuales periódicos y capitalización configurable.

## Arquitectura
- `compound-interest.logic.ts`: Fórmula de interés compuesto con aportes periódicos y desglose de capital vs intereses.
- `compound-interest.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `compound-interest.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
