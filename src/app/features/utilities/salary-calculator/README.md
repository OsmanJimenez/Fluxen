# Hourly ↔ Annual Salary (`salary-calculator`)

Convierte salarios entre tarifa por hora, diaria, semanal, quincenal, mensual y anual según jornada laboral.

## Arquitectura
- `salary-calculator.logic.ts`: Conversión bidireccional exacta basada en horas semanales y semanas por año.
- `salary-calculator.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `salary-calculator.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
