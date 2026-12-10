# Quote / Estimate Generator (`quote-generator`)

Generador local de cotizaciones y presupuestos comerciales con fecha de vigencia, descuentos y condiciones de aprobación.

## Qué hace esta feature
- Soporta fecha de expiración de la oferta, plazo estimado de entrega, descuentos comerciales e impuestos.
- Exporta el presupuesto en HTML imprimible (PDF) y JSON.

## Archivos de la slice
- `quote-generator.definition.ts`: definición y manifiesto lazy.
- `quote-generator.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `quote-generator.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `quote-generator.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
