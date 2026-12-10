# Proforma Invoice (`proforma-invoice`)

Generador de facturas proforma para trámites aduaneros, comercio exterior y aprobaciones previas al embarque.

## Qué hace esta feature
- Incluye campo de Incoterm/Aduana, códigos arancelarios HS/SKU por partida y vigencia de oferta.
- Permite exportar HTML imprimible y JSON sin subir datos comerciales a servidores.

## Archivos de la slice
- `proforma-invoice.definition.ts`: definición y manifiesto lazy.
- `proforma-invoice.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `proforma-invoice.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `proforma-invoice.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
