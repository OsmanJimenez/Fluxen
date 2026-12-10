# Percentage Change (`percentage-change`)

Calcula el cambio porcentual (aumento o disminución) y la diferencia absoluta entre dos valores.

## Arquitectura
- `percentage-change.logic.ts`: Fórmula ((nuevo - anterior) / |anterior|) × 100 con clasificación de variación.
- `percentage-change.component.{ts,html,scss}`: interfaz interactiva con cálculo reactivo instantáneo mediante Angular Signals y Atralume.
- `percentage-change.spec.ts`: pruebas unitarias verificando fórmulas matemáticas y casos límite.
