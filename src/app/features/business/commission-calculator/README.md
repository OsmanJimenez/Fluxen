# Commission Calculator (`commission-calculator`)

Calcula comisiones por ventas, compensación total (base + comisión + bono) y tasa efectiva sobre el volumen vendido.

## Qué hace esta feature
- Calcula la comisión pura (`ventas * tasa / 100`), la compensación total (`base + comisión + bono`) y la tasa efectiva sobre ventas.

## Archivos de la slice
- `commission-calculator.definition.ts`: definición y manifiesto lazy.
- `commission-calculator.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `commission-calculator.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `commission-calculator.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
