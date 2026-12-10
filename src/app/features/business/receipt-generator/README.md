# Receipt Generator (`receipt-generator`)

Generador local de recibos de pago con método de transacción, número de referencia y conceptos liquidados.

## Qué hace esta feature
- Registra el método de pago, referencia bancaria/transacción y desglose de importes recibidos.
- Genera comprobante limpio listo para imprimir o guardar como PDF.

## Archivos de la slice
- `receipt-generator.definition.ts`: definición y manifiesto lazy.
- `receipt-generator.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `receipt-generator.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `receipt-generator.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
