# Percentile Calculator (`percentile-calculator`)

Calcula cuartiles (`Q1`, `Mediana`, `Q3`), rango intercuartílico (`IQR`), `P10`, `P90`, `P95`, `P99` y cualquier percentil personalizado mediante interpolación lineal (método R-7).

## Archivos de la slice
- `percentile-calculator.definition.ts`, `percentile-calculator.logic.ts`, `percentile-calculator.component.{ts,html,scss}`, `percentile-calculator.spec.ts`.

## Limitaciones reales
- Utiliza el método estándar de interpolación lineal `pos = (p/100) * (n - 1)`.
