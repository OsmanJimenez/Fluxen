# SIP Calculator (`sip-calculator`)

Calcula el valor futuro de un Plan de Inversión Sistemática (SIP) mensual con tasa anual esperada.

## Arquitectura
- `sip-calculator.logic.ts`: Fórmula de anualidad anticipada FV = P · [((1+i)^n - 1) / i] · (1+i).
- `sip-calculator.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `sip-calculator.spec.ts`: pruebas unitarias verificando resultados y casos límite.
