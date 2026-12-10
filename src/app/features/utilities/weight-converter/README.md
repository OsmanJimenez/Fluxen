# Weight Converter (`weight-converter`)

Convierte unidades (kg a libras y todas las unidades de la tabla SI/NIST) con conversión instantánea y tabla comparativa completa.

## Arquitectura
- `weight-converter.logic.ts`: Conversión lineal exacta mediante `WEIGHT_UNITS` en `infrastructure/utilities/unit-tables.ts`.
- `weight-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `weight-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
