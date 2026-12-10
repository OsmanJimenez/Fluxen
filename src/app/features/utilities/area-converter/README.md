# Area Converter (`area-converter`)

Convierte unidades (m² a ft² y todas las unidades de la tabla SI/NIST) con conversión instantánea y tabla comparativa completa.

## Arquitectura
- `area-converter.logic.ts`: Conversión lineal exacta mediante `AREA_UNITS` en `infrastructure/utilities/unit-tables.ts`.
- `area-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `area-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
