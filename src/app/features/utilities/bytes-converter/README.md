# Bytes Converter (`bytes-converter`)

Convierte unidades (GB a MiB y todas las unidades de la tabla SI/NIST) con conversión instantánea y tabla comparativa completa.

## Arquitectura
- `bytes-converter.logic.ts`: Conversión lineal exacta mediante `BYTES_UNITS` en `infrastructure/utilities/unit-tables.ts`.
- `bytes-converter.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `bytes-converter.spec.ts`: pruebas unitarias verificando resultados y casos límite.
