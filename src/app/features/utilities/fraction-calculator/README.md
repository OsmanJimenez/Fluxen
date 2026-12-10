# Fraction Calculator (`fraction-calculator`)

Suma, resta, multiplica y divide fracciones reduciendo automáticamente al máximo común divisor y número mixto.

## Arquitectura
- `fraction-calculator.logic.ts`: Aritmética racional exacta con algoritmo de Euclides para simplificación.
- `fraction-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `fraction-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
