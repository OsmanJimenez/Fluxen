# Mortgage Calculator (`mortgage-calculator`)

Calcula cuota hipotecaria mensual (P&I + impuesto predial + seguro), enganche y costo total a largo plazo.

## Arquitectura
- `mortgage-calculator.logic.ts`: Amortización hipotecaria sobre precio menos enganche con impuestos y seguro anual prorrateado.
- `mortgage-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `mortgage-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
