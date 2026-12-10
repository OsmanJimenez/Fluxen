# Purchase Order Generator (`purchase-order`)

Generador de Órdenes de Compra (PO) para proveedores con fecha requerida de entrega, destino de almacén y SKUs.

## Qué hace esta feature
- Registra comprador, proveedor, dirección de entrega, fecha objetivo y partidas por SKU con cálculo de IVA.
- Exportable a HTML imprimible (PDF) y JSON.

## Archivos de la slice
- `purchase-order.definition.ts`: definición y manifiesto lazy.
- `purchase-order.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `purchase-order.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `purchase-order.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
