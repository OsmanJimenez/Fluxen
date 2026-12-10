# Average Calculator (`average-calculator`)

Calcula media aritmética, mediana, moda, suma, conteo, mínimo, máximo y desviación estándar de una lista de números.

## Arquitectura
- `average-calculator.logic.ts`: Parser numérico tolerante a comas/espacios/saltos de línea y estadísticas descriptivas exactas.
- `average-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `average-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
