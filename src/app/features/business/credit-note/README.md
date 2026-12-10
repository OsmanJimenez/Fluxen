# Credit Note (`credit-note`)

Emisor de notas de crédito contables con referencia a la factura original e importes acreditados en negativo.

## Qué hace esta feature
- Aplica signo negativo (`isCredit: true`) al subtotal, impuestos y total acreditado para reflejar devoluciones o correcciones de factura.
- Incluye referencia a la factura original y motivo del ajuste.

## Archivos de la slice
- `credit-note.definition.ts`: definición y manifiesto lazy.
- `credit-note.logic.ts`: esquema inicial del documento, cálculo de totales y renderizado HTML imprimible.
- `credit-note.component.{ts,html,scss}`: editor interactivo de partidas y metadatos conectado a `fx-commercial-doc-studio`.
- `credit-note.spec.ts`: pruebas semánticas de totales monetarios/logísticos y renderizado HTML.

## Limitaciones reales
- La exportación a PDF utiliza el diálogo nativo de impresión del navegador (`window.print`) sobre el HTML formateado para funcionar 100 % offline sin dependencias pesadas.
