# Tip Calculator (`tip-calculator`)

Calcula propina rápida con presets (10%, 15%, 18%, 20%), total final y división por persona.

## Arquitectura
- `tip-calculator.logic.ts`: Cálculo de propina, total y monto individual con presets configurables.
- `tip-calculator.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `tip-calculator.spec.ts`: pruebas unitarias verificando resultados y casos límite.
