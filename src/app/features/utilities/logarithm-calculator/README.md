# Logarithm Calculator (`logarithm-calculator`)

Calcula logaritmo en cualquier base (log_b(x)), logaritmo natural (ln), logaritmo base 10 y logaritmo binario (log₂).

## Arquitectura
- `logarithm-calculator.logic.ts`: Cambio de base exacto Math.log(x) / Math.log(b) con validación de dominio x > 0 y b > 0, b ≠ 1.
- `logarithm-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `logarithm-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
