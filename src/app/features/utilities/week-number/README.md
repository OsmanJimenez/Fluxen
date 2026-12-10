# Week Number (`week-number`)

Calcula el número de semana ISO 8601 (1–53), año ISO, día del año (1–366) y rango lunes–domingo de esa semana.

## Arquitectura
- `week-number.logic.ts`: Algoritmo ISO 8601 basado en el jueves de la semana actual en UTC.
- `week-number.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `week-number.spec.ts`: pruebas unitarias verificando resultados y casos límite.
