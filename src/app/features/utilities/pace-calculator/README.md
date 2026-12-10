# Running Pace Calculator (`pace-calculator`)

Calcula ritmo por kilómetro y por milla, velocidad en km/h y tiempos estimados para 5K, 10K, media maratón y maratón.

## Arquitectura
- `pace-calculator.logic.ts`: Cálculo de ritmo (min:seg/km y min:seg/mi) y proyecciones de distancia.
- `pace-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `pace-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
