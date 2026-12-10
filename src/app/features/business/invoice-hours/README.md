# Timesheet to Invoice (`invoice-hours`)

Convierte registros de horas trabajadas (horas × tarifa por hora) en una factura profesional lista para cobrar.

## Qué hace esta feature
- Opera en modo `timesheet` calculando automáticamente `horas × tarifa/h` por fila (soporta decimales como `6.5 h`), total de horas y total facturable.
- Soporta descuentos, impuestos opcionales y exportación imprimible a PDF/HTML/JSON.

## Archivos de la slice
- `invoice-hours.definition.ts`: definición y manifiesto lazy.
- `invoice-hours.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `invoice-hours.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `invoice-hours.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
