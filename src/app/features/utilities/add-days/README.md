# Add / Subtract Days (`add-days`)

Suma o resta N días (o semanas) a una fecha calendario y devuelve la fecha resultante y el día de la semana.

## Arquitectura
- `add-days.logic.ts`: Aritmética de fechas en UTC sin desplazamientos por horario de verano.
- `add-days.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `add-days.spec.ts`: pruebas unitarias verificando resultados y casos límite.
