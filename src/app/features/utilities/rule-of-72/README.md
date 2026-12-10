# Rule of 72 (`rule-of-72`)

Estima los años necesarios para duplicar una inversión mediante la Regla del 72 y los compara con el cálculo logarítmico exacto.

## Arquitectura
- `rule-of-72.logic.ts`: Comparativa entre 72 / tasa y ln(2) / ln(1 + tasa/100).
- `rule-of-72.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `rule-of-72.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
