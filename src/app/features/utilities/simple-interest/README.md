# Simple Interest (`simple-interest`)

Calcula interés simple I = P × r × t sin capitalización.

## Arquitectura
- `simple-interest.logic.ts`: Fórmula exacta I = P · (r/100) · t y monto total P + I.
- `simple-interest.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `simple-interest.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
