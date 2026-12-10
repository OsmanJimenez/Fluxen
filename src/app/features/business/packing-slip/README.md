# Packing Slip (`packing-slip`)

Generador de listas de empaque (Packing Slips) para envíos logísticos con cantidades pedidas y enviadas, omitiendo estrictamente precios.

## Qué hace esta feature
- Diseñado específicamente en modo `packing-slip`: oculta columnas de precio/moneda y calcula únicamente total de unidades pedidas vs. unidades enviadas.
- Permite registrar transportista, número de bultos y peso del embarque.

## Archivos de la slice
- `packing-slip.definition.ts`: definición y manifiesto lazy.
- `packing-slip.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `packing-slip.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `packing-slip.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
