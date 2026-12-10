# Working Days Calculator (`working-days`)

Cuenta los días laborables (lunes a viernes) entre dos fechas excluyendo fines de semana y días festivos personalizados.

## Arquitectura
- `working-days.logic.ts`: Iteración exacta día a día en UTC excluyendo sábados, domingos y lista de festivos ISO.
- `working-days.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `working-days.spec.ts`: pruebas unitarias verificando resultados y casos límite.
