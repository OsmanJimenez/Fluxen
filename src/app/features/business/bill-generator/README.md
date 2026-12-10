# Simple Bill Generator (`bill-generator`)

Creador rápido de cuentas simples y notas de cobro para clientes en mostrador o servicios puntuales.

## Qué hace esta feature
- Simplifica el flujo de cobro con líneas rápidas, cálculo de impuestos y método de pago.
- Genera versión imprimible lista para guardar en PDF desde el navegador.

## Archivos de la slice
- `bill-generator.definition.ts`: definición y manifiesto lazy.
- `bill-generator.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `bill-generator.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `bill-generator.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
