# Calorie Calculator (TDEE) (`calorie-calculator`)

Calcula Tasa Metabólica Basal (Mifflin-St Jeor) y gasto calórico diario total (TDEE) para mantener, bajar o subir de peso.

## Arquitectura
- `calorie-calculator.logic.ts`: Ecuación Mifflin-St Jeor con multiplicadores de actividad física.
- `calorie-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `calorie-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
