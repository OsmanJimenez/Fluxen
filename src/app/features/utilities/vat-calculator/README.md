# VAT / GST / Sales Tax (`vat-calculator`)

Agrega o extrae IVA/GST/impuesto sobre ventas de un precio neto o bruto.

## Arquitectura
- `vat-calculator.logic.ts`: Cálculo bidireccional: añadir impuesto (neto × (1 + r)) o extraerlo (bruto / (1 + r)).
- `vat-calculator.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `vat-calculator.spec.ts`: pruebas unitarias verificando resultados y casos límite.
