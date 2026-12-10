# Modulo Calculator (`modulo-calculator`)

Calcula módulo euclidiano (siempre ≥ 0), residuo truncado (JS %) y cociente entero.

## Arquitectura
- `modulo-calculator.logic.ts`: Diferencia módulo matemático ((a % b) + |b|) % |b| frente a residuo truncado.
- `modulo-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `modulo-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
