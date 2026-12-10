# CAGR Calculator (`cagr-calculator`)

Calcula la Tasa de Crecimiento Anual Compuesta (CAGR) entre un valor inicial y final en N años.

## Arquitectura
- `cagr-calculator.logic.ts`: Fórmula CAGR = (final / inicial)^(1/n) - 1 y crecimiento total acumulado.
- `cagr-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `cagr-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
