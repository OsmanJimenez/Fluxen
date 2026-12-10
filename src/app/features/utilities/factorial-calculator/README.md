# Factorial Calculator (`factorial-calculator`)

Calcula el factorial exacto n! usando BigInt para enteros grandes hasta n = 2000 sin pérdida de precisión.

## Arquitectura
- `factorial-calculator.logic.ts`: Multiplicación exacta con BigInt y conteo de dígitos y ceros finales.
- `factorial-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `factorial-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
