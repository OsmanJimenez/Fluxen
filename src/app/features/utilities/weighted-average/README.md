# Weighted Average (`weighted-average`)

Calcula el promedio ponderado sum(valor × peso) / sum(peso) a partir de pares valor:peso.

## Arquitectura
- `weighted-average.logic.ts`: Parser de líneas valor,peso y cálculo de media ponderada y suma de pesos.
- `weighted-average.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `weighted-average.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
