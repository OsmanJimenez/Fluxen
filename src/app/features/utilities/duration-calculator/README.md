# Duration Calculator (`duration-calculator`)

Suma duraciones en formato humano (ej. 1h 30m, 2:20:00, 45s) y las formatea como HH:MM:SS e ISO 8601 (PT...).

## Arquitectura
- `duration-calculator.logic.ts`: Parser multi-formato de duraciones a segundos totales y serialización ISO 8601.
- `duration-calculator.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `duration-calculator.spec.ts`: pruebas unitarias verificando resultados y casos límite.
