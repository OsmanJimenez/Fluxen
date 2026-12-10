# Fuel Cost Calculator (`fuel-cost-calculator`)

Calcula litros necesarios, costo total del combustible y costo por kilómetro de un viaje.

## Arquitectura
- `fuel-cost-calculator.logic.ts`: Cálculo a partir de distancia (km), rendimiento (L/100 km) y precio por litro.
- `fuel-cost-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `fuel-cost-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
