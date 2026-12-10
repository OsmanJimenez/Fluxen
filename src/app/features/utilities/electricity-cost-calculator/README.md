# Electricity Cost Calculator (`electricity-cost-calculator`)

Calcula el consumo en kWh y costo eléctrico diario, mensual y anual de un dispositivo según su potencia en Watts.

## Arquitectura
- `electricity-cost-calculator.logic.ts`: Conversión W × h / 1000 a kWh y proyección diaria, mensual (30d) y anual (365d).
- `electricity-cost-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `electricity-cost-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
