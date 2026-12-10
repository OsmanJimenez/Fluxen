# Invoice Generator (`invoice-generator`)

Generador local de facturas comerciales con líneas detalladas, descuentos, impuestos y exportación imprimible a PDF/HTML/JSON.

## Qué hace esta feature
- Calcula automáticamente subtotal, descuento porcentual, base imponible, impuestos y total redondeado a 2 decimales.
- Incluye vencimiento, condiciones de pago, datos de emisor/cliente y descarga en HTML imprimible o JSON estructurado.

## Archivos de la slice
- `invoice-generator.definition.ts`: definición y manifiesto lazy.
- `invoice-generator.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `invoice-generator.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `invoice-generator.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
