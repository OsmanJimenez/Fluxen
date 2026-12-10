# GCD & LCM Calculator (`gcd-lcm`)

Calcula el Máximo Común Divisor (MCD/GCD) y Mínimo Común Múltiplo (MCM/LCM) para dos o más enteros.

## Arquitectura
- `gcd-lcm.logic.ts`: Algoritmo de Euclides iterativo extendido a listas arbitrarias de enteros.
- `gcd-lcm.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `gcd-lcm.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
