# ROI Calculator (`roi-calculator`)

Calcula el Retorno sobre la Inversión (ROI), ganancia neta y rendimiento anualizado.

## Arquitectura
- `roi-calculator.logic.ts`: ROI = (final - invertido) / invertido × 100 y retorno anualizado compuesto.
- `roi-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `roi-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
