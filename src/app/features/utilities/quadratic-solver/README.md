# Quadratic Equation Solver (`quadratic-solver`)

Resuelve ecuaciones cuadráticas ax² + bx + c = 0 devolviendo discriminante, raíces reales o complejas y vértice de la parábola.

## Arquitectura
- `quadratic-solver.logic.ts`: Fórmula general con soporte completo para discriminante positivo, cero y negativo (raíces complejas).
- `quadratic-solver.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `quadratic-solver.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
