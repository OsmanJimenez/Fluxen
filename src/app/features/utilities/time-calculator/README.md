# Time Calculator (`time-calculator`)

Suma o resta dos intervalos de tiempo en horas, minutos y segundos.

## Arquitectura
- `time-calculator.logic.ts`: Normalización a segundos totales, aritmética con signo y descomposición a días/horas/minutos/segundos.
- `time-calculator.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `time-calculator.spec.ts`: pruebas unitarias verificando resultados y casos límite.
