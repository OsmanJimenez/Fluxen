# BMI Calculator (`bmi-calculator`)

Calcula el Índice de Masa Corporal (IMC/BMI), clasificación OMS y rango de peso saludable según estatura.

## Arquitectura
- `bmi-calculator.logic.ts`: Fórmula peso / estatura² en unidades métricas y rangos OMS (18.5–24.9).
- `bmi-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `bmi-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
