# Date Difference (`date-difference`)

Calcula días totales, semanas, horas y días laborables entre dos fechas.

## Arquitectura
- `date-difference.logic.ts`: Diferencia exacta en UTC y conteo de días hábiles lunes–viernes.
- `date-difference.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `date-difference.spec.ts`: pruebas unitarias verificando resultados y casos límite.
