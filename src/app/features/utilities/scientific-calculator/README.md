# Scientific Calculator (`scientific-calculator`)

Calculadora científica segura basada en parser de descenso recursivo (sin eval) con trigonometría, logaritmos, potencias, factoriales e historial.

## Arquitectura
- `scientific-calculator.logic.ts`: Parser matemático seguro (`evaluateMathExpression`) con soporte DEG/RAD y variables.
- `scientific-calculator.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `scientific-calculator.spec.ts`: pruebas unitarias verificando resultados y casos límite.
