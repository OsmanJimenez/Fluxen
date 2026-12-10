# Age Calculator (`age-calculator`)

Calcula la edad exacta en años, meses y días, el total de días vividos y cuántos días faltan para el próximo cumpleaños.

## Arquitectura
- `age-calculator.logic.ts`: Diferencia calendárica exacta en UTC respetando meses de 28–31 días y años bisiestos.
- `age-calculator.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `age-calculator.spec.ts`: pruebas unitarias verificando resultados y casos límite.
