# Split Bill Calculator (`split-bill`)

Divide una cuenta entre varias personas aplicando propina, impuestos opcionales y redondeo por persona.

## Arquitectura
- `split-bill.logic.ts`: Cálculo de subtotal, propina, total grupal y cuota exacta por comensal.
- `split-bill.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `split-bill.spec.ts`: pruebas unitarias verificando resultados y casos límite.
