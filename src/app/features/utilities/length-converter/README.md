# Length Converter (`length-converter`)

Convierte unidades (km a millas y todas las unidades de la tabla SI/NIST) con conversión instantánea y tabla comparativa completa.

## Arquitectura
- `length-converter.logic.ts`: Conversión lineal exacta mediante `LENGTH_UNITS` en `infrastructure/utilities/unit-tables.ts`.
- `length-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `length-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
