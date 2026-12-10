# Relative Time (`relative-time`)

Calcula tiempo relativo legible (ej. "hace 3 días", "dentro de 2 horas") entre una fecha objetivo y una referencia usando Intl.RelativeTimeFormat.

## Arquitectura
- `relative-time.logic.ts`: Selección automática de unidad óptima y formateo localizado con Intl.RelativeTimeFormat.
- `relative-time.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `relative-time.spec.ts`: pruebas unitarias verificando resultados y casos límite.
