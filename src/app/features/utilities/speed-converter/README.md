# Speed Converter (`speed-converter`)

Convierte unidades (km/h a mph y todas las unidades de la tabla SI/NIST) con conversión instantánea y tabla comparativa completa.

## Arquitectura
- `speed-converter.logic.ts`: Conversión lineal exacta mediante `SPEED_UNITS` en `infrastructure/utilities/unit-tables.ts`.
- `speed-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `speed-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
