# Scientific Calculator Pro (`scientific-calculator-pro`)

Calculadora científica avanzada con soporte de variables personalizadas (x, y, z), modo grados/radianes, funciones trigonométricas, hiperbólicas, logaritmos, factoriales e historial.

## Arquitectura
- `scientific-calculator-pro.logic.ts`: Parser matemático seguro (`evaluateMathExpression`) con soporte DEG/RAD y variables.
- `scientific-calculator-pro.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `scientific-calculator-pro.spec.ts`: pruebas unitarias verificando resultados y casos límite.
