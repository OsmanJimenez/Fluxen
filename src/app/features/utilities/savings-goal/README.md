# Savings Goal Calculator (`savings-goal`)

Calcula cuántos meses y años toma alcanzar una meta de ahorro con depósitos mensuales e interés anual.

## Arquitectura
- `savings-goal.logic.ts`: Simulación mensual exacta con capitalización de intereses hasta alcanzar la meta.
- `savings-goal.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `savings-goal.spec.ts`: pruebas unitarias verificando resultados y casos límite.
