# Break-even Calculator (`break-even-calculator`)

Calcula el punto de equilibrio en unidades e ingresos necesarios para cubrir tus costos fijos y variables.

## Qué hace esta feature
- Calcula margen de contribución (`precio - costo variable`), razón de contribución %, unidades exactas de equilibrio (`ceil(costosFijos / margen)`), ingresos de equilibrio y unidades necesarias para una utilidad objetivo.
- Rechaza con mensaje claro los escenarios donde el precio no supera al costo variable.

## Archivos de la slice
- `break-even-calculator.definition.ts`: definición y manifiesto lazy.
- `break-even-calculator.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `break-even-calculator.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `break-even-calculator.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
