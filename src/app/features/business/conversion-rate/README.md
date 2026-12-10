# Conversion Rate Calculator (`conversion-rate`)

Mide la tasa de conversión (CR%), visitantes necesarios por conversión y proyecciones de resultados según tráfico objetivo.

## Qué hace esta feature
- Calcula la tasa de conversión `(conversiones / visitantes) * 100`, los visitantes requeridos por cada conversión y la proyección de conversiones para un volumen objetivo.

## Archivos de la slice
- `conversion-rate.definition.ts`: definición y manifiesto lazy.
- `conversion-rate.logic.ts`: fórmulas financieras puras y validación de bordes (división por cero / márgenes inválidos).
- `conversion-rate.component.{ts,html,scss}`: calculadora reactiva con señales, tarjetas KPI y copia del resumen.
- `conversion-rate.spec.ts`: pruebas unitarias con valores de referencia exactos.

## Limitaciones reales
- Cálculos puramente financieros/estadísticos locales sin redondeo fiscal específico por jurisdicción.
