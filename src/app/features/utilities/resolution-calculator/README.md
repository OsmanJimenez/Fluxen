# Resolution Calculator (`resolution-calculator`)

Calcula megapíxeles, relación de aspecto simplificada, densidad de píxeles (PPI) y tamaño de punto para cualquier pantalla o imagen.

## Arquitectura
- `resolution-calculator.logic.ts`: Cálculo de píxeles totales, MCD para relación de aspecto y PPI diagonal √(w²+h²)/pulgadas.
- `resolution-calculator.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `resolution-calculator.spec.ts`: pruebas unitarias verificando resultados y casos límite.
