# Expense Report (`expense-report`)

Generador de reportes de gastos detallados para solicitudes de reembolso por fecha, categoría y centro de costos.

## Qué hace esta feature
- Opera en modo `expense-report` (fecha/categoría + concepto + importe directo) sumando el total reembolsable exacto.
- Exporta el reporte en HTML imprimible (PDF) y JSON.

## Archivos de la slice
- `expense-report.definition.ts`: definición y manifiesto lazy.
- `expense-report.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `expense-report.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `expense-report.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
